import type { Metadata } from "next";
import { baseMetadata } from "@/lib/metadata";
import AboutSection from "./AboutSection";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "About Us | Codrix Solutions",
  description:
    "Learn more about Codrix Solutions — our mission, vision, and team.",
  openGraph: {
    ...baseMetadata.openGraph,
    title: "About Codrix Solutions",
    description:
      "Discover our story and how we build exceptional digital experiences.",
    url: "https://codrix.example.com/about",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "About Codrix Solutions",
    description:
      "Discover our story and how we build exceptional digital experiences.",
  },
};

const AboutPage = () => {
  return <AboutSection />;
};
export default AboutPage;
