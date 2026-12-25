(async () => {
  const $ = (id) => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  const zh = (q.get("lang") || navigator.language).startsWith("zh");
  const t = (a, b) => (zh ? a : b);
  document.documentElement.lang = zh ? "zh" : "en";
  const back =
    (q.get("from") === "city" ? "/daily-city/" : "/") +
    "?lang=" +
    (zh ? "zh-hans" : "en");
  $("back").href = back;
  if (!window.atlas) return;
  const { client, user, active, flush, snapshot, merge } = window.atlas;
  $("title").textContent = t("我的账号", "My account");
  $("google").textContent = t("使用 Google 继续", "Continue with Google");
  $("send").textContent = t("发送邮箱验证码", "Send email code");
  $("codeLabel").textContent = t("邮箱验证码", "Email code");
  $("confirm").textContent = t("验证并继续", "Verify and continue");
  $("logout").textContent = t("退出登录", "Sign out");
  $("sync").textContent = t("立即同步", "Sync now");
  $("import").textContent = t("合并本机游客记录", "Import guest progress");
  $("privacy").textContent = t(
    "首次验证将创建账号。邮箱由 Supabase 处理。登录后同步收藏与每日落针，用于计算成绩和连续天数。本机游客记录仅在你选择合并时上传。",
    "First sign-in creates an account. Supabase handles your email. Bookmarks and daily pins sync for scores and streaks. Guest data uploads only on import.",
  );
  const message = (m) => ($("status").textContent = m);
  const fail = () =>
    message(
      t(
        "操作未完成，请检查网络、登录状态或验证码后重试。",
        "Check your connection, session or code and retry.",
      ),
    );
  const check = (r) => {
    if (r.error) throw r.error;
    return r.data;
  };
  function bind(id, fn) {
    const el = $(id);
    el[el.tagName === "FORM" ? "onsubmit" : "onclick"] = async (e) => {
      e.preventDefault();
      const b = el.querySelector("button") || el;
      b.disabled = true;
      message("…");
      try {
        await fn();
      } catch {
        fail();
      } finally {
        b.disabled = false;
      }
    };
  }
  try {
    const db = await client();
    const auth = db.auth;
    function enter(uid) {
      localStorage.setItem(active, JSON.stringify(uid));
      location.replace(
        "/account/?" +
          new URLSearchParams({
            lang: zh ? "zh" : "en",
            from: q.get("from") === "city" ? "city" : "atlas",
          }),
      );
    }
    if (q.has("code")) {
      const code = q.get("code");
      history.replaceState({}, "", location.pathname);
      enter(check(await auth.exchangeCodeForSession(code)).user.id);
      return;
    }
    const session = check(await auth.getSession()).session;
    if ((session?.user.id ?? null) !== user) {
      enter(session?.user.id ?? null);
      return;
    }
    $("login").hidden = !!user;
    $("profile").hidden = !user;
    message("");
    bind("google", async () => {
      check(
        await auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: location.href.split("#")[0] },
        }),
      );
    });
    bind("mail", async () => {
      check(await auth.signInWithOtp({ email: $("email").value.trim() }));
      $("verify").hidden = false;
      $("code").focus();
      message(t("请查收邮箱验证码", "Check your inbox"));
    });
    bind("verify", async () =>
      enter(
        check(
          await auth.verifyOtp({
            email: $("email").value.trim(),
            token: $("code").value.trim(),
            type: "email",
          }),
        ).user.id,
      ),
    );
    if (!user) return;
    $("address").textContent = session.user.email;
    const sync = async () => {
      await flush();
      message(t("已同步", "Synced"));
    };
    bind("sync", sync);
    bind("import", async () => {
      const guest = snapshot((k) => k);
      const combined = merge(snapshot(), { marks: [] }, guest);
      localStorage.setItem(user + ":oik-marks", JSON.stringify(combined.marks));
      localStorage.setItem(
        user + ":oik-daily-city-v1",
        JSON.stringify(combined.cities),
      );
      await sync();
    });
    bind("logout", async () => {
      check(await auth.signOut({ scope: "local" }));
      localStorage.removeItem(active);
      for (const k of ["baseline", "oik-marks", "oik-daily-city-v1"])
        localStorage.removeItem(user + ":" + k);
      location.replace(back);
    });
    await sync();
  } catch {
    fail();
  }
})();
