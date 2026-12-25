import { betterAuth } from "better-auth";
import { passkey } from "@better-auth/passkey";
import { emailOTP } from "better-auth/plugins/email-otp";
export function methods(env) {
  return {
    google: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
    email: !!((env.MAIL || env.RESEND_API_KEY) && env.MAIL_FROM),
  };
}
export function options(env) {
  const enabled = methods(env);
  const origin = "https://oikoumene.space";
  return {
    appName: "Oikoumene",
    baseURL: origin,
    secret: env.BETTER_AUTH_SECRET,
    database: env.DB,
    user: { deleteUser: { enabled: true } },
    session: { freshAge: 300 },
    advanced: {
      ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
      useSecureCookies: true,
    },
    rateLimit: {
      enabled: true,
      storage: "database",
      window: 60,
      max: 60,
      customRules: {
        "/email-otp/send-verification-otp": { window: 60, max: 3 },
        "/passkey/generate-register-options": { window: 60, max: 6 },
      },
    },
    socialProviders: enabled.google
      ? {
          google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {},
    plugins: [
      passkey({
        rpID: "oikoumene.space",
        rpName: "Oikoumene",
        origin,
        authenticatorSelection: {
          residentKey: "required",
          userVerification: "required",
        },
        registration: {
          requireSession: false,
          resolveUser() {
            const id = crypto.randomUUID();
            return { id, name: "Atlas " + id.slice(0, 8) };
          },
          async afterVerification({ ctx, user }) {
            if (await ctx.context.internalAdapter.findUserById(user.id)) return;
            const created = await ctx.context.internalAdapter.createUser({
              email: user.id + "@passkey.invalid",
              name: user.name,
              emailVerified: false,
            });
            return { userId: created.id };
          },
        },
      }),
      ...(enabled.email
        ? [
            emailOTP({
              storeOTP: "hashed",
              expiresIn: 300,
              allowedAttempts: 5,
              async sendVerificationOTP({ email, otp, type }) {
                if (type !== "sign-in" || email.endsWith(".invalid"))
                  throw Error("Invalid request");
                const mail = {
                  from: env.MAIL_FROM,
                  to: email,
                  subject: "Oikoumene · 登录验证码 / Sign-in code",
                  text: otp + " · 5 分钟内有效 / Valid for 5 minutes.",
                };
                if (env.MAIL) await env.MAIL.send(mail);
                else {
                  const result = await fetch("https://api.resend.com/emails", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: "Bearer " + env.RESEND_API_KEY,
                    },
                    body: JSON.stringify(mail),
                  });
                  if (!result.ok) throw Error("Mail delivery failed");
                }
              },
            }),
          ]
        : []),
    ],
  };
}
export const createAuth = (env) => betterAuth(options(env));
