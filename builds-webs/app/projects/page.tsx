import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Our Projects | BuildsWebs – Digital Growth, SEO & Web Engineering",
  description:
    "Explore projects, web applications, and digital growth systems engineered by BuildsWebs.",
  alternates: { canonical: "https://www.buildswebs.com/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="sp">
      <div className="sp-hero" style={{ minHeight: "45vh", display: "flex", alignItems: "center" }}>
        <div className="wrap" style={{ width: "100%" }}>
          <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Our Projects" },
            ]}
          />
          <p className="kicker">Portfolio &amp; Engineering Work</p>
          <h1>Our Projects</h1>
        </div>
      </div>
    </main>
  );
}

