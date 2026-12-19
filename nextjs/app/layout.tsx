import type { Metadata } from "next";
import { Caveat, Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

// 本文は丸ゴシック、見出し番号やキャプションなどの飾りは手書き風の Caveat
const zen = Zen_Maru_Gothic({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-zen", preload: false });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gomorishita.com"),
  alternates: { languages: { ja: "/", en: "/en/" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${zen.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
