import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Website Design Packages & Pricing",
  description: `Compare ${siteData.brand} website design packages and find a practical fit for your business goals and budget.`,
  alternates: { canonical: "/pricing" },
};

export default PricingPage;