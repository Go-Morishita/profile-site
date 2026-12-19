"use client";

import Script from "next/script";
import { useState, type FormEvent } from "react";

// Turnstile のサイトキーは公開値。ローカル確認では公式テストキー(1x00000000000000000000AA)を環境変数で差し込む
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAG3Punsylzb3Ja7s";

type Status = "idle" | "sending" | "sent" | "error";

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const inputClass =
  "w-full rounded-lg border border-white/10 bg-neutral-950/60 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 outline-none transition focus:border-cyan-300/60";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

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
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-white/10 bg-neutral-900/70 p-4">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      <div className="grid gap-3 md:grid-cols-2">
        <label className="space-y-1 text-sm text-neutral-300">
          <span>Name</span>
          <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
        </label>
        <label className="space-y-1 text-sm text-neutral-300">
          <span>Email</span>
          <input name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="block space-y-1 text-sm text-neutral-300">
        <span>Message</span>
        <textarea name="message" required maxLength={5000} rows={5} className={inputClass} />
      </label>
      <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="dark" />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:-translate-y-0.5 hover:border-cyan-200 disabled:opacity-50"
        >
          {status === "sending" ? "Sending..." : "Send"}
        </button>
        <p role="status" className="text-sm">
          {status === "sent" && <span className="text-emerald-300">送信しました。ありがとうございます！</span>}
          {status === "error" && <span className="text-rose-300">送信に失敗しました。時間をおいて再度お試しください。</span>}
        </p>
      </div>
    </form>
  );
}
