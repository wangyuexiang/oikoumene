(() => {
  const cfg = window.atlasConfig;
  if (!cfg) return;
  const city = "oik-daily-city-v1",
    marks = "oik-marks",
    active = "oik-account";
  const read = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  };
  const user = read(active, null);
  const scoped = (k) =>
    user && [city, marks].includes(k) ? user + ":" + k : k;
  const key = (m) => m.t + ":" + m.id;
  const snapshot = (scope = scoped) => ({
    cities: read(scope(city), {}),
    marks: read(scope(marks), []),
  });
  const empty = { cities: {}, marks: [] };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // Only apply local bookmark changes since the last successful sync.
  function merge(remote, base, local) {
    const before = new Set(base.marks.map(key)),
      now = new Set(local.marks.map(key));
    const additions = local.marks.filter((m) => !before.has(key(m)));
    const combined = new Map(additions.map((m) => [key(m), m]));
    for (const m of remote.marks)
      if (!before.has(key(m)) || now.has(key(m))) combined.set(key(m), m);
    return {
      cities: { ...local.cities, ...remote.cities },
      marks: [...combined.values()],
    };
  }
  const baseline = user + ":baseline";
  const ui = () => document.querySelectorAll("[data-account]");
  const cn = () =>
    document.documentElement.lang.startsWith("zh") ||
    new URLSearchParams(location.search).get("lang")?.startsWith("zh");
  function link(failed = false) {
    ui().forEach((a) => {
      a.hidden = false;
      a.href =
        "/account/?from=" +
        (location.pathname.startsWith("/daily-city") ? "city" : "atlas") +
        "&lang=" +
        (cn() ? "zh" : "en");
      a.textContent = failed
        ? cn()
          ? "同步失败 · 重试"
          : "Retry sync"
        : user
          ? cn()
            ? "我的账号"
            : "Account"
          : cn()
            ? "登录并同步"
            : "Sign in to sync";
    });
  }
  let sdk;
  function client() {
    return (sdk ??= new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "/account/supabase.js";
      s.onload = () =>
        resolve(
          window.supabase.createClient(cfg.url, cfg.key, {
            auth: { flowType: "pkce", detectSessionInUrl: false },
          }),
        );
      s.onerror = () => reject(new Error("SDK unavailable"));
      document.head.append(s);
    }));
  }
  async function sync() {
    if (!user) return;
    const db = await client();
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data, error } = await db
        .from("atlas_progress")
        .select("*")
        .eq("owner", user)
        .maybeSingle();
      if (error) throw error;
      const local = snapshot(),
        remote = data ? { cities: data.cities, marks: data.marks } : empty;
      const next = merge(remote, read(baseline, empty), local);
      if (!data || !same(next, remote)) {
        const table = db.from("atlas_progress");
        const query = data
          ? table
              .update({ ...next, revision: data.revision + 1 })
              .eq("owner", user)
              .eq("revision", data.revision)
          : table.insert({ ...next, owner: user });
        const result = await query.select("revision");
        if (result.error?.code === "23505") continue;
        if (result.error) throw result.error;
        if (!result.data.length) continue;
      }
      if (read(active, null) !== user) return;
      localStorage.setItem(baseline, JSON.stringify(next));
      const current = snapshot();
      const merged = merge(next, local, current);
      localStorage.setItem(scoped(city), JSON.stringify(merged.cities));
      localStorage.setItem(scoped(marks), JSON.stringify(merged.marks));
      link();
      if (!same(current, merged))
        window.dispatchEvent(new Event("atlas-progress"));
      if (same(next, merged)) return;
    }
    throw Error("Conflict");
  }
  let pending = Promise.resolve();
  const flush = () => (pending = pending.catch(() => {}).then(sync));
  function changed(k) {
    if (user && [city, marks].includes(k)) flush().catch(() => link(true));
  }
  window.atlas = {
    scoped,
    changed,
    link,
    client,
    flush,
    user,
    merge,
    active,
    snapshot,
  };
  addEventListener("storage", (e) => {
    if (e.key === active && read(active, null) !== user) location.reload();
  });
  addEventListener("pageshow", () => {
    if (read(active, null) !== user) location.reload();
  });
  if (!location.pathname.startsWith("/account")) {
    addEventListener("DOMContentLoaded", () => {
      link();
      changed(city);
    });
    addEventListener("online", () => changed(city));
    addEventListener("focus", () => changed(city));
  }
})();
