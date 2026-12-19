import type { Metadata } from "next";
import { Site } from "./components/Site";

export const metadata: Metadata = {
  title: "森下 剛 | Go Morishita",
  description:
    "クラウド(インフラ)を軸に、AWS 上で AI を活用した SaaS をつくるフルスタックエンジニア。楽天でデータセンターのアーキテクチャと Linux に携わっています。",
};

export default function Home() {
  return <Site lang="ja" />;
}
