import type { Metadata } from "next";
import { Site } from "../components/Site";

export const metadata: Metadata = {
  title: "Go Morishita",
  description:
    "Full-stack engineer with infrastructure at the core. Building AI-powered SaaS on AWS as a product manager at Nauh.",
};

export default function HomeEn() {
  return <Site lang="en" />;
}
