import type { Metadata } from "next";
import WorkPage from "@/components/pages/WorkPage";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Selected Web Design Concepts",
  description: `See illustrative website concepts from ${siteData.brand} for education, healthcare and real estate businesses.`,
  alternates: { canonical: "/work" },
};

export default WorkPage;