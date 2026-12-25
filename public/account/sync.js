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
  const progressKeys = [city, marks, "oik-seen", "oik-recent", "oik-quiz"];
  const scoped = (k) => (user && progressKeys.includes(k) ? user + ":" + k : k);
  const plain = (k) => k;
  function progress(scope = scoped) {
    return {
      ...snapshot(scope),
      seen: read(scope("oik-seen"), {}),
      recent: read(scope("oik-recent"), []),
      quiz: read(scope("oik-quiz"), {}),
    };
  }
  function clearProgress(scope = scoped) {
    for (const key of progressKeys) localStorage.removeItem(scope(key));
    if (user && scope === scoped) localStorage.removeItem(baseline);
    // Invalidate open tabs so their stale in-memory state cannot undo the clear.
    const signal = scope("oik-marks") + ":cleared";
    localStorage.setItem(signal, String(Date.now()));
    localStorage.removeItem(signal);
  }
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
            ? "账号与数据"
            : "Account & data"
          : cn()
            ? "游客数据与登录"
            : "Guest data & sign-in";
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
    progress,
    clearProgress,
    plain,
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
    if (e.key === scoped(marks) + ":cleared" && e.newValue) location.reload();
    if (e.key === active && read(active, null) !== user) location.reload();
  });
  addEventListener("pageshow", (event) => {
    if (event.persisted) {
      location.reload();
      return;
    }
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
