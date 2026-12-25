# Accounts

Guest play works independently. The account links appear only when public/account/config.js is enabled. Supabase JS 2.121.0 is vendored from dist/umd/supabase.js with its MIT license. The SDK loads on demand.

1. Run supabase/migrations/001_progress.sql in the intended Supabase project. Verify row level security with two accounts.
2. Set Supabase Auth Site URL to https://oikoumene.space and allow https://oikoumene.space/account/** as a redirect. Use the same origin through sign-in. Configure verified custom SMTP for public mail. Include {{ .Token }} in the Magic Link and Confirm signup templates. Enable email registration and rate limits.
3. Create a Google OAuth web client. Register the exact callback shown in Supabase Google provider settings (https://PROJECT.supabase.co/auth/v1/callback). Put the client ID and secret there only. Enable the provider.
4. Test a staging copy with the project URL and public publishable key. In public/account/config.js set window.atlasConfig = {url:"https://PROJECT.supabase.co",key:"sb_publishable_..."}. Never use a service key. Test email, Google, import, logout, two browsers and guest isolation before enabling production. Reset the config to null to hide account links.
5. Daily City saves the first synced pin per UTC day. Keep puzzle ordering stable. Bookmarks merge by type and ID with optimistic retries. The earlier atlas multiple-choice quiz and browsing history remain local. Signing out removes account caches on this browser. Sync before logout to keep offline changes.

Tests run with node tests/progress.cjs and node tests/rls.cjs (requires @electric-sql/pglite 0.6.4). The latter uses a disposable local PostgreSQL instance.
