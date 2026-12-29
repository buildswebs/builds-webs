"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");
  const isLandingPage = pathname === "/free-audit";

  if (isStudio) {
    return <>{children}</>;
  }

  if (isLandingPage) {
    return (
      <>
        <SmoothScroll />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <FloatingWidgets />
      </>
    );
  }

  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}
