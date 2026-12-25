import { Miniflare } from "miniflare";
import WebAuthnEmulator from "webauthn-emulator";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const origin = "https://oikoumene.space";
const mf = new Miniflare({
  workers: [
    {
      name: "test",
      modules: [
        {
          type: "ESModule",
          path: "test.js",
          contents: readFileSync(process.argv[2], "utf8"),
        },
      ],
      compatibilityFlags: ["nodejs_compat"],
      compatibilityDate: "2026-08-06",
      d1Databases: ["DB"],
      bindings: {
        BETTER_AUTH_SECRET: crypto.randomUUID() + crypto.randomUUID(),
      },
    },
  ],
});
try {
  const db = await mf.getD1Database("DB", "test");
  for (const sql of readFileSync("migrations/0001.sql", "utf8").split(";"))
    if (sql.trim()) await db.prepare(sql).run();
  const jar = new Map();
  async function call(path, body, owner, expected = 200) {
    const headers = {
      origin,
      cookie: [...jar].map((pair) => pair.join("=")).join("; "),
      "content-type": "application/json",
      "cf-connecting-ip": "192.0.2.1",
    };
    if (owner) headers["x-atlas-user"] = owner;
    const r = await mf.dispatchFetch(origin + "/api/" + path, {
      method: body ? (owner && path === "progress" ? "PUT" : "POST") : "GET",
      headers,
      body: JSON.stringify(body),
    });
    for (const h of r.headers.getSetCookie()) {
      const [k, v] = h.split(";")[0].split("=");
      jar.set(k, v);
    }
    assert.match(r.headers.get("cache-control"), /no-store/);
    const text = await r.text();
    assert.equal(r.status, expected, path + " " + text.slice(0, 140));
    return text ? JSON.parse(text) : null;
  }
  const em = new (WebAuthnEmulator.default ?? WebAuthnEmulator)();
  await call("progress", undefined, undefined, 401);
  const opts = await call("auth/passkey/generate-register-options");
  const response = await em.createJSON(origin, opts);
  await call("auth/passkey/verify-registration", {
    response,
    createSession: true,
  });
  const uid = (await call("auth/get-session")).user.id;
  const payload = {
    cities: { 21000: [10, 20] },
    marks: [{ t: "city", id: "Paris" }],
    revision: 0,
  };
  await call("progress", payload, uid);
  await call("progress", payload, uid, 409);
  await call("progress", undefined, "other", 403);
  await call("auth/sign-out", {});
  await call("progress", undefined, uid, 401);
  const auth = await call("auth/passkey/generate-authenticate-options");
  await call("auth/passkey/verify-authentication", {
    response: await em.getJSON(origin, auth),
  });
  assert.deepEqual(await call("progress", undefined, uid), {
    ...payload,
    revision: 1,
  });
  await call("auth/delete-user", {}, "other", 403);
  await call("auth/delete-user", {}, uid);
  await call("progress", undefined, uid, 401);
  for (const table of ["user", "session", "atlas_progress", "passkey"]) {
    assert.equal(
      (await db.prepare("SELECT count(*) AS n FROM " + table).first()).n,
      0,
    );
  }
  console.log("Deletion cascade OK");
  console.log("Registration, sync, conflict, isolation, logout and login OK");
} finally {
  await mf.dispose();
}
