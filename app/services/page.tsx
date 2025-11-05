import type { Metadata } from "next";
import { baseMetadata } from "@/lib/metadata";
import ServiceSection from "./ServiceSection";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Our Services | Codrix Solutions",
  description: "Explore the web design and development services we offer.",
  openGraph: {
    ...baseMetadata.openGraph,
    title: "Services - Codrix Solutions",
    description:
      "Explore how Codrix Solutions can help your business grow online.",
    url: "https://codrix.example.com/services",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "Our Services | Codrix Solutions",
    description: "Explore our web design and development services.",
  },
};

const ServicesPage = () => {
  return <ServiceSection />;
};

export default ServicesPage;
