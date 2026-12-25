# Security and privacy

Do not publish security details, email addresses, account identifiers, cookies or exports in issues. Until private reporting is enabled, request a private contact channel from the maintainer without including details.

Store credentials only as Worker secrets for oikoumene. The D1 binding ID and OAuth callback are public configuration. Keep local credentials in an ignored .dev.vars file. Never commit database dumps, tokens or real user records. Rotate any exposed secrets immediately and review access logs.

Run npm ci and npm test before deploying. Tests use disposable local data. Monitor Workers errors and D1 quotas. If a release fails, roll back the Worker to the last working version. Check the schema before any data restoration and reconcile deletions before bringing restored data online.
