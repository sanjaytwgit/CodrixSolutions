import { Metadata } from "next";
import { baseMetadata } from "@/lib/metadata";
import ContactSection from "./ContactSection";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Contact Us | Codrix Solutions",
  description:
    "Get in touch with Codrix Solutions for collaborations and inquiries.",
  openGraph: {
    ...baseMetadata.openGraph,
    title: "Contact Codrix Solutions",
    description: "We’d love to hear from you — send us a message today.",
    url: "https://codrix.example.com/contact",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "Contact Codrix Solutions",
    description: "Reach out to the Codrix Solutions team today.",
  },
};

const ContactPage = () => {
  return <ContactSection />;
};
export default ContactPage;
