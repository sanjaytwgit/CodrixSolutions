import type { Metadata } from "next";
import { baseMetadata } from "@/lib/metadata";
import JoinSection from "./JoinSection";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Join the Team | Codrix Solutions",
  description:
    "Become part of the Codrix Solutions team and help us build the future of the web.",
  openGraph: {
    ...baseMetadata.openGraph,
    title: "Join the Team - Codrix Solutions",
    description:
      "We’re always looking for passionate designers, developers, and creators to join us.",
    url: "https://codrix.example.com/join-the-team",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "Join the Team | Codrix Solutions",
    description:
      "We're hiring! Explore opportunities to grow with Codrix Solutions.",
  },
};

const JoinPage = () => {
  return <JoinSection />;
};

export default JoinPage;
