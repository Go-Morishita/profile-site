"use client";

import Script from "next/script";
import { useState, type FormEvent } from "react";
import type { Lang } from "../content";

// Turnstile のサイトキーは公開値。ローカル確認では公式テストキー(1x00000000000000000000AA)を環境変数で差し込む
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAG3Punsylzb3Ja7s";

type Status = "idle" | "sending" | "sent" | "error";

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const TEXT = {
  ja: { name: "お名前", email: "メールアドレス", message: "メッセージ", send: "送信する", sending: "送信中…", sent: "送信しました。ありがとうございます!", error: "送信に失敗しました。時間をおいて再度お試しください。" },
  en: { name: "Name", email: "Email", message: "Message", send: "Send message", sending: "Sending…", sent: "Sent. Thank you!", error: "Something went wrong. Please try again later." },
};

export function ContactForm({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<Status>("idle");
  const t = TEXT[lang];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      // トークンは使い捨てなので、送信のたびに作り直す
      window.turnstile?.reset();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card form flex flex-col gap-3.5 p-6 md:p-7">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      <div className="grid gap-3.5 md:grid-cols-2">
        <label className="label">
          {t.name}
          <input name="name" required maxLength={100} autoComplete="name" className="field" />
        </label>
        <label className="label">
          {t.email}
          <input name="email" type="email" required maxLength={254} autoComplete="email" spellCheck={false} className="field" />
        </label>
      </div>
      <label className="label">
        {t.message}
        <textarea name="message" required maxLength={5000} rows={5} className="field" />
      </label>
      <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" data-language={lang} />
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="pill pill-primary disabled:opacity-50">
          {status === "sending" ? t.sending : t.send}
        </button>
        <p role="status" aria-live="polite" className="text-sm font-semibold">
          {status === "sent" && <span className="text-[#0F7A55]">{t.sent}</span>}
          {status === "error" && <span className="text-[#B42318]">{t.error}</span>}
        </p>
      </div>
    </form>
  );
}
