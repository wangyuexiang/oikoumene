import { createAuth, methods } from "./auth.js";
const origin = "https://oikoumene.space";
function json(body, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "private, no-store" },
  });
}
function valid({ cities, marks }) {
  return (
    cities &&
    typeof cities === "object" &&
    !Array.isArray(cities) &&
    Object.entries(cities).every(
      ([d, p]) =>
        /^\d{1,6}$/.test(d) &&
        Array.isArray(p) &&
        p.length === 2 &&
        p.every(Number.isFinite) &&
        p[0] >= -30 &&
        p[0] <= 150 &&
        p[1] >= 0 &&
        p[1] <= 80,
    ) &&
    Array.isArray(marks) &&
    marks.every(
      (m) =>
        m &&
        typeof m.t === "string" &&
        typeof m.id === "string" &&
        (m.y == null || Number.isFinite(m.y)),
    )
  );
}
async function handle(request, env) {
  const url = new URL(request.url),
    p = url.pathname;
  if (p === "/cf.json") return json({ country: request.cf?.country || null });
  if (!p.startsWith("/api/")) return env.ASSETS.fetch(request);
  if (url.origin !== origin) return json(null, 403);
  if (request.method !== "GET" && request.headers.get("origin") !== origin)
    return json(null, 403);
  if (p === "/api/methods") return json(methods(env));
  const auth = createAuth(env);
  if (p.startsWith("/api/auth/")) {
    const route = p.slice("/api/auth/".length);
    const allowed = [
      "get-session",
      "sign-out",
      "delete-user",
      "passkey/generate-register-options",
      "passkey/generate-authenticate-options",
      "passkey/verify-registration",
      "passkey/verify-authentication",
    ];
    if (methods(env).google) allowed.push("sign-in/social", "callback/google");
    if (methods(env).email)
      allowed.push("email-otp/send-verification-otp", "sign-in/email-otp");
    if (!allowed.includes(route)) return json(null, 404);
    if (route === "delete-user") {
      const session = await auth.api.getSession({ headers: request.headers });
      if (!session || request.headers.get("x-atlas-user") !== session.user.id)
        return json(null, 403);
    }
    return auth.handler(request);
  }
  if (p !== "/api/progress") return json(null, 404);
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return json(null, 401);
  const uid = session.user.id;
  if (request.headers.get("x-atlas-user") !== uid) return json(null, 403);
  if (request.method === "GET") {
    const row = await env.DB.prepare(
      "SELECT revision,payload FROM atlas_progress WHERE owner=?",
    )
      .bind(uid)
      .first();
    return json(
      row ? { revision: row.revision, ...JSON.parse(row.payload) } : null,
    );
  }
  if (request.method !== "PUT") return json(null, 405);
  if (Number(request.headers.get("content-length") ?? 0) > 500000)
    return json(null, 413);
  if (!request.body) return json(null, 400);
  let size = 0;
  const limited = request.body.pipeThrough(
    new TransformStream({
      transform(chunk, controller) {
        size += chunk.byteLength;
        if (size > 500000) controller.error(new Error("Payload too large"));
        else controller.enqueue(chunk);
      },
    }),
  );
  const body = await new Response(limited).json().catch(() => null);
  if (size > 500000) return json(null, 413);
  if (!body || !valid(body) || !Number.isSafeInteger(body.revision))
    return json(null, 400);
  const payload = JSON.stringify({ cities: body.cities, marks: body.marks });
  const query =
    body.revision === 0
      ? env.DB.prepare(
          "INSERT OR IGNORE INTO atlas_progress(owner,payload) VALUES(?,?)",
        ).bind(uid, payload)
      : env.DB.prepare(
          "UPDATE atlas_progress SET payload=?, revision=revision+1 WHERE owner=? AND revision=?",
        ).bind(payload, uid, body.revision);
  return json(null, (await query.run()).meta.changes ? 200 : 409);
}
export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (!path.startsWith("/api/") && path !== "/cf.json")
      return env.ASSETS.fetch(request);
    try {
      const res = await handle(request, env);
      const out = new Response(res.body, res);
      out.headers.set("Cache-Control", "private, no-store");
      out.headers.set("X-Content-Type-Options", "nosniff");
      out.headers.set("Referrer-Policy", "no-referrer");
      out.headers.set(
        "Content-Security-Policy",
        "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
      );
      return out;
    } catch {
      return json({ error: "Service unavailable" }, 503);
    }
  },
};
