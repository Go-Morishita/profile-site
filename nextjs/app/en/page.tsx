import type { Metadata } from "next";
import { Site } from "../components/Site";

export const metadata: Metadata = {
  title: "Go Morishita",
  description:
    "Full-stack engineer with cloud and infrastructure at the core. Building AI-powered SaaS on AWS, and working on data center architecture and Linux at Rakuten.",
};

export default function HomeEn() {
  return <Site lang="en" />;
}
