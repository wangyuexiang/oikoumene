# Oikoumene accounts

Only https://oikoumene.space hosts the account API. The Worker binds the isolated oikoumene-accounts D1 database as DB. Never share its credentials, sessions or tables with other sites. Store BETTER_AUTH_SECRET in Worker secrets.

Passkeys are discoverable and require user verification. Save them in a synced password manager. There is no recovery by email for passkey-only accounts. Their internal email identifiers use the reserved .invalid domain. Guest data stays on-device until an explicit import. Progress sync uses a session-bound owner and optimistic revisions. Each UTC day's first synced pin wins. Keep puzzle order stable.

Optional independent login methods appear when configured. They do not automatically link to passkey accounts.

- For Google, configure a Web OAuth client with callback https://oikoumene.space/api/auth/callback/google and set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET as Worker secrets.
- For email OTP, first verify public sending eligibility, sender DNS and delivery. Bind Cloudflare Email Sending as MAIL and configure MAIL_FROM for the dedicated sender. Never enable public signup with a verified-recipient-only plan.

Run npm ci and npm test for an isolated Miniflare database and virtual WebAuthn test. Apply future migrations with Wrangler against DB. Keep all secrets out of Git.

On Workers Free, public OTP can use Resend instead of a MAIL binding. Verify a dedicated sender, store a sending-only RESEND_API_KEY and MAIL_FROM in the oikoumene Worker, and test delivery before inviting users. MAIL takes precedence, so leave it unbound on verified-only plans. No paid upgrade is required by the code. Do not put secrets in wrangler.toml.

The account page exports bookmarks and guesses. Better Auth requires a session less than five minutes old for deletion. Tests assert that D1 cascades remove the user, credential, session and game records.
