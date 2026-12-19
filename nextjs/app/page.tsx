import type { Metadata } from "next";
import { Site } from "./components/Site";

export const metadata: Metadata = {
  title: "森下 剛 | Go Morishita",
  description:
    "インフラストラクチャを軸に、AWS 上で AI を活用した SaaS をつくるフルスタックエンジニア。ナウアでプロダクトマネージャーとして AI SaaS の開発に携わっています。",
};

export default function Home() {
  return <Site lang="ja" />;
}
