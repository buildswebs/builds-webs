"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import PageLoader from "@/components/PageLoader";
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

  const isHome = pathname === "/";

  if (isStudio) {
    return <>{children}</>;
  }

  if (isLandingPage) {
    return (
      <>
        <SmoothScroll />
        <Suspense fallback={null}>
          <PageLoader />
        </Suspense>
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
      <Suspense fallback={null}>
        <PageLoader />
      </Suspense>
      <Header />
      <main style={{ paddingTop: isHome ? 0 : "72px" }}>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}
