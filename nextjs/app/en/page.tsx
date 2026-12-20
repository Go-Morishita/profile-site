import type { Metadata } from "next";
import { Site } from "../components/Site";

export const metadata: Metadata = {
  title: "Go Morishita",
  description:
    "Building AI-powered SaaS on AWS at the intersection of infrastructure and AI. Currently a PM intern at Nauh, working on a RAG-based AI SaaS.",
};

export default function HomeEn() {
  return <Site lang="en" />;
}
