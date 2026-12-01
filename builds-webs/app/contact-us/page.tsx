import type { Metadata } from "next";
import ContactPage, { metadata as contactMetadata } from "../contact/page";

export const metadata: Metadata = {
  ...contactMetadata,
  alternates: { canonical: "https://www.buildswebs.com/contact" },
};

export default function ContactUsPage() {
  return <ContactPage />;
}

