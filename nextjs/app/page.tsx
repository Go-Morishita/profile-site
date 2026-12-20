import type { Metadata } from "next";
import { Site } from "./components/Site";

export const metadata: Metadata = {
  title: "森下 剛 | Go Morishita",
  description:
    "インフラストラクチャ × AI を軸に、AWS 上で AI SaaS を設計・開発しています。ナウアでは PM インターンとして、RAG を活用した AI SaaS の開発に携わっています。",
};

export default function Home() {
  return <Site lang="ja" />;
}
