// gomorishita.com の Worker。静的ファイル配信・www リダイレクト・お問い合わせフォームの受け口を担う
// 秘密情報: TURNSTILE_SECRET_KEY（`wrangler secret put TURNSTILE_SECRET_KEY`。ローカルは .dev.vars）

const TO = "go.morishita.jp@gmail.com";
const FROM = { email: "contact@gomorishita.com", name: "gomorishita.com" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body: object, status = 200) => Response.json(body, { status });

async function verifyTurnstile(token: string, secret: string, ip: string | null) {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
  });
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

async function handleContact(request: Request, env: Env) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "invalid_request" }, 400);
  }
  // 件名に入るので改行を除去（ヘッダーインジェクション対策）
  const name = String(form.get("name") ?? "").replace(/[\r\n]+/g, " ").trim();
  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  const token = String(form.get("cf-turnstile-response") ?? "");

  if (
    !name || name.length > 100 ||
    !EMAIL_RE.test(email) || email.length > 254 ||
    !message || message.length > 5000
  ) {
    return json({ error: "invalid_input" }, 400);
  }
  if (!token || !(await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get("CF-Connecting-IP")))) {
    return json({ error: "captcha_failed" }, 403);
  }

  try {
    await env.CONTACT_EMAIL.send({
      to: TO,
      from: FROM,
      replyTo: email,
      subject: `[gomorishita.com] お問い合わせ: ${name}`,
      text: `名前: ${name}\nメール: ${email}\n\n${message}\n`,
    });
  } catch (e) {
    console.error("send failed", e);
    return json({ error: "send_failed" }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
