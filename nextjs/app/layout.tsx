import type { Metadata } from "next";
import { Caveat, Noto_Sans_JP, Outfit, Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

// 空テーマ: Outfit + Noto Sans JP / ノートテーマ: Zen Maru Gothic + Caveat
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const noto = Noto_Sans_JP({ subsets: ["latin"], variable: "--font-noto", preload: false });
const zen = Zen_Maru_Gothic({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-zen", preload: false });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gomorishita.com"),
  alternates: { languages: { ja: "/", en: "/en/" } },
};

// 保存済みのテーマを描画前に反映する(読み込み時のちらつき防止)
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="sky"||t==="note")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ja"
      data-theme="sky"
      suppressHydrationWarning
      className={`${outfit.variable} ${noto.variable} ${zen.variable} ${caveat.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
