if (location.hostname === "www.oikoumene.space")
  location.replace(
    "https://oikoumene.space" + location.pathname + location.search,
  );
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
  const { user, active, flush, snapshot, merge } = window.atlas;
  $("title").textContent = t("我的账号", "My account");
  $("google").textContent = t("使用 Google 继续", "Continue with Google");
  $("send").textContent = t("发送邮箱验证码", "Send email code");
  $("codeLabel").textContent = t("邮箱验证码", "Email code");
  $("confirm").textContent = t("验证并继续", "Verify and continue");
  $("logout").textContent = t("退出登录", "Sign out");
  $("sync").textContent = t("立即同步", "Sync now");
  $("import").textContent = t("合并本机游客记录", "Import guest progress");
  $("privacy").textContent = t(
    "请将通行密钥保存到可同步的密码管理器。丢失密钥后无法找回此账号。登录后同步收藏与每日落针，用于计算成绩和连续天数。本机游客记录仅在你选择合并时上传。",
    "Save your passkey in a synced password manager. Lost passkeys cannot be recovered here. Bookmarks and daily pins sync for scores and streaks. Guest data uploads only on import.",
  );
  const message = (m) => ($("status").textContent = m);
  const fail = () =>
    message(
      t(
        "未完成，请检查网络或浏览器的通行密钥设置后重试。",
        "Check your connection or passkey settings and retry.",
      ),
    );
  async function request(path, body) {
    const r = await fetch(
      "/api/" + path,
      body
        ? {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(body),
          }
        : { cache: "no-store" },
    );
    if (!r.ok) throw Error("Request failed");
    return r.json();
  }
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
    const session = await request("auth/get-session");
    const uid = session?.user.id ?? null;
    if (uid !== user) {
      localStorage.setItem(active, JSON.stringify(uid));
      location.reload();
      return;
    }
    $("login").hidden = !!user;
    $("profile").hidden = !user;
    message("");
    if (!user) {
      $("signin").textContent = t("使用通行密钥登录", "Sign in with a passkey");
      $("register").textContent = t(
        "创建通行密钥账号",
        "Create a passkey account",
      );
      if (!window.PublicKeyCredential) {
        $("signin").hidden = $("register").hidden = true;
        message(
          t("浏览器不支持通行密钥", "Passkeys unavailable in this browser"),
        );
      }
      for (const register of [true, false])
        bind(register ? "register" : "signin", async () => {
          const optionsJSON = await request(
            "auth/passkey/generate-" +
              (register ? "register" : "authenticate") +
              "-options",
          );
          const lib = window.SimpleWebAuthnBrowser;
          const response = await (
            register ? lib.startRegistration : lib.startAuthentication
          )({ optionsJSON });
          await request(
            "auth/passkey/verify-" +
              (register ? "registration" : "authentication"),
            register ? { response, createSession: true } : { response },
          );
          location.reload();
        });
      const methods = await request("methods");
      $("google").hidden = !methods.google;
      $("mail").hidden = !methods.email;
      bind("google", async () => {
        const { url } = await request("auth/sign-in/social", {
          provider: "google",
          callbackURL: location.href,
          disableRedirect: true,
        });
        location.assign(url);
      });
      bind("mail", async () => {
        await request("auth/email-otp/send-verification-otp", {
          email: $("email").value.trim(),
          type: "sign-in",
        });
        $("verify").hidden = false;
        $("code").focus();
        message(t("请查收邮箱验证码", "Check your inbox"));
      });
      bind("verify", async () => {
        await request("auth/sign-in/email-otp", {
          email: $("email").value.trim(),
          otp: $("code").value.trim(),
        });
        location.reload();
      });
      return;
    }
    $("address").textContent = session.user.email.endsWith("@passkey.invalid")
      ? session.user.name
      : session.user.email;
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
    function clearAccount() {
      localStorage.removeItem(active);
      for (const k of ["baseline", "oik-marks", "oik-daily-city-v1"])
        localStorage.removeItem(user + ":" + k);
      location.replace(back);
    }
    $("export").textContent = t("导出收藏和落针", "Export bookmarks and pins");
    bind("export", async () => {
      await flush();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify(snapshot(), null, 2)], {
          type: "application/json",
        }),
      );
      a.download = "oikoumene-progress.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      message(t("请妥善保管导出文件", "Keep the downloaded file private."));
    });
    $("erase").textContent = t("删除账号", "Delete account");
    bind("erase", async () => {
      if (
        prompt(
          t(
            "此操作会永久删除账号、收藏和游戏记录。请先导出数据。输入 DELETE 确认。",
            "Permanently delete your account, bookmarks and game history. Export first. Type DELETE to confirm.",
          ),
        ) !== "DELETE"
      ) {
        message("");
        return;
      }
      const res = await fetch("/api/auth/delete-user", {
        method: "POST",
        headers: { "content-type": "application/json", "x-atlas-user": user },
        body: "{}",
      });
      if (!res.ok) {
        message(
          t(
            "未删除。请退出后重新登录，在五分钟内重试。",
            "Not deleted. Sign out, sign in again and retry within five minutes.",
          ),
        );
        return;
      }
      clearAccount();
    });
    bind("logout", async () => {
      try {
        await flush();
      } catch {
        if (
          !confirm(
            t(
              "未能同步，仍退出并移除本地账号记录？",
              "Sync failed. Sign out and discard unsynced changes?",
            ),
          )
        )
          return;
      }
      await request("auth/sign-out", {});
      clearAccount();
    });
    await sync();
  } catch {
    fail();
  }
})();
