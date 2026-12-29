import type { Metadata } from "next";
import GrowbizPageTitle from "@/components/GrowbizPageTitle";
import AuditCta from "@/components/AuditCta";
import ClientBrowserShowcase from "@/components/ClientBrowserShowcase";
import { getSortedClientProjects } from "@/data/clients";

export const metadata: Metadata = {
  title: "Our Projects | BuildsWebs – Digital Growth, SEO & Web Engineering",
  description:
    "Explore client websites, web applicatidadons, and digital growth systems engineered by BuildsWebs.",
  alternates: { canonical: "https://www.buildswebs.com/projects" },
};

export default function ProjectsPage() {
  const clients = getSortedClientProjects();

  return (
    <>
      <GrowbizPageTitle
        title="Our Projects"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Projects" },
        ]}
      />
      <ClientBrowserShowcase clients={clients} />
      <AuditCta />
    </>
  );
}
