import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Web Design & Development Services",
  description: `Explore ${siteData.brand} web design, landing page, e-commerce and custom web application services for growing businesses.`,
  alternates: { canonical: "/services" },
};

export default ServicesPage;