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
  const {
    user,
    active,
    flush,
    snapshot,
    merge,
    progress,
    clearProgress,
    plain,
  } = window.atlas;
  const title = t("账号与数据", "Account & data");
  document.title = title + " · Oikoumene";
  $("title").textContent = title;
  $("intro").textContent = t(
    "地图、专题、测验和每日一城都可以直接使用，无需注册。",
    "Explore the atlas, themes, quizzes and Daily City without an account.",
  );
  $("continue").href = back;
  $("continue").textContent =
    q.get("from") === "city"
      ? t("以游客身份继续游戏", "Keep playing as a guest")
      : t("以游客身份浏览地图", "Explore as a guest");
  $("local").textContent = t(
    "本浏览器的游客记录",
    "Guest data in this browser",
  );
  $("guestExport").textContent = t("导出 JSON", "Export JSON");
  $("guestClear").textContent = t("清除游客记录", "Clear guest data");
  $("scope").textContent = t(
    "清除后无法恢复。语言和显示偏好会保留，不影响任何账号或其他设备。",
    "Clearing is permanent. Preferences, accounts and other devices are unaffected.",
  );
  $("optional").textContent = t(
    "登录或注册（可选）",
    "Sign in or register (optional)",
  );
  $("benefits").textContent = t(
    "需要跨设备同步收藏与落针时再注册。登录不会自动合并游客记录。",
    "Register only if you want to sync bookmarks and pins. Guest data is never imported automatically.",
  );
  $("accountScope").textContent = t(
    "收藏和每日落针跨设备同步。浏览与测验记录仅保存在本机，退出时清除。如需保留，请先导出。",
    "Bookmarks and pins sync. Visits and quizzes are local and cleared on sign-out. Export first to keep them.",
  );
  $("eraseScope").textContent = t(
    "删除账号需要在登录后五分钟内操作。不会删除游客记录、下载文件或密码管理器中的密钥。",
    "Delete within five minutes of signing in. Guest records, downloads and credentials in your password manager remain.",
  );
  function describe(data) {
    const counts = [
      data.marks.length,
      Object.keys(data.cities).length,
      Object.keys(data.seen).length,
      data.quiz.days?.length || 0,
    ];
    return t(
      ["收藏", "落针", "浏览", "测验天数"],
      ["Bookmarks", "Pins", "Visited", "Quiz days"],
    )
      .map((label, i) => label + " " + counts[i])
      .join(" · ");
  }
  function refreshGuest() {
    $("guest").hidden = !!user;
    if (user) return;
    const data = progress(plain);
    $("counts").textContent = describe(data);
    $("guestClear").disabled = !(
      data.marks.length ||
      Object.keys(data.cities).length ||
      Object.keys(data.seen).length ||
      data.recent.length ||
      Object.keys(data.quiz).length
    );
  }
  function download(kind, data) {
    const a = document.createElement("a");
    const record = {
      format: "oikoumene-v1",
      scope: kind,
      exportedAt: new Date().toISOString(),
      ...data,
    };
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(record, null, 2)], { type: "application/json" }),
    );
    a.download =
      "oikoumene-" + kind + "-" + record.exportedAt.slice(0, 10) + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    message(
      t(
        "已请求下载，请妥善保管文件。",
        "Download requested. Keep the file private.",
      ),
    );
  }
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
        if (id === "guestClear") refreshGuest();
      }
    };
  }
  try {
    localStorage.getItem(active);
  } catch {
    $("intro").textContent = t(
      "浏览器已限制本地存储。仍可继续浏览，但无法保存进度或登录。",
      "Storage is unavailable. You can browse without saving progress or signing in.",
    );
    $("guest").hidden = false;
    $("guest").querySelector("section").hidden = true;
    $("privacy").hidden = true;
    return;
  }
  refreshGuest();
  addEventListener("storage", () => {
    if (!user) refreshGuest();
  });
  bind("guestExport", () => download("guest", progress(plain)));
  bind("guestClear", () => {
    if (
      !confirm(
        t(
          "永久清除本浏览器的游客收藏、每日落针、浏览历史和测验记录？建议先导出。",
          "Permanently clear guest bookmarks, daily pins, visits and quizzes in this browser? Export first.",
        ),
      )
    ) {
      message("");
      return;
    }
    clearProgress(plain);
    refreshGuest();
    message(
      t("已清除本浏览器的游客记录。", "Guest data cleared from this browser."),
    );
  });
  if (location.hostname === "www.oikoumene.space") {
    $("privacy").hidden = true;
    $("back").href =
      "https://oikoumene.space" + location.pathname + location.search;
    $("back").textContent = t(
      "前往主域名登录（本机游客数据分开保存）",
      "Sign in on the main domain (separate guest storage)",
    );
    return;
  }
  try {
    const session = await request("auth/get-session");
    const uid = session?.user.id ?? null;
    if (uid !== user) {
      if (user) clearProgress();
      localStorage.setItem(active, JSON.stringify(uid));
      location.reload();
      return;
    }
    $("login").hidden = !!user;
    $("profile").hidden = !user;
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
      $("summary").textContent = describe(progress());
      message(t("已同步", "Synced"));
    };
    bind("sync", sync);
    bind("import", async () => {
      const guest = snapshot(plain);
      if (!guest.marks.length && !Object.keys(guest.cities).length) {
        message(
          t(
            "没有可合并的游客收藏或落针。",
            "No guest bookmarks or pins to import.",
          ),
        );
        return;
      }
      if (
        !confirm(
          t(
            "将本机游客的收藏和每日落针上传到此账号？同一天保留账号记录。游客原件仍留在本机。",
            "Upload guest bookmarks and pins to this account? Existing days take priority. Guest copies remain on this device.",
          ),
        )
      ) {
        message("");
        return;
      }
      await flush();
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
      clearProgress();
      location.replace(back);
    }
    $("export").textContent = t(
      "导出账号资料和进度（JSON）",
      "Export profile and progress (JSON)",
    );
    bind("export", async () => {
      await flush();
      const { id, name, email, createdAt } = session.user;
      download("account", {
        profile: {
          id,
          name,
          createdAt,
          email: email.endsWith("@passkey.invalid") ? null : email,
        },
        ...progress(),
      });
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
