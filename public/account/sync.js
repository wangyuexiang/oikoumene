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
        (location.hostname === "www.oikoumene.space"
          ? "https://oikoumene.space"
          : "") +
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
  async function sync() {
    if (!user) return;
    const headers = {
      "x-atlas-user": user,
      "content-type": "application/json",
    };
    for (let attempt = 0; attempt < 5; attempt++) {
      const response = await fetch("/api/progress", {
        headers,
        cache: "no-store",
      });
      if (!response.ok) throw Error("Read failed");
      const data = await response.json();
      const local = snapshot(),
        remote = data ? { cities: data.cities, marks: data.marks } : empty;
      const next = merge(remote, read(baseline, empty), local);
      if (!data || !same(next, remote)) {
        const result = await fetch("/api/progress", {
          method: "PUT",
          headers,
          body: JSON.stringify({ ...next, revision: data?.revision ?? 0 }),
        });
        if (result.status === 409) continue;
        if (!result.ok) throw Error("Write failed");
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
