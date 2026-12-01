"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import styles from "./PageLoader.module.css";

export default function PageLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(true);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const safetyTimerRef = useRef<NodeJS.Timeout | null>(null);
  const currentPathRef = useRef(pathname);

  const hideLoader = useCallback((delay = 350) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setVisible(false);
    }, delay);
  }, []);

  const showLoader = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setVisible(true);

    // Safety timeout: ensure loader never remains permanently stuck
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    safetyTimerRef.current = setTimeout(() => {
      setVisible(false);
    }, 2500);
  }, []);

  // 1. Initial Page Load Dismissal
  useEffect(() => {
    hideLoader(600);
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [hideLoader]);

  // 2. Route Change Detection (pathname or searchParams change)
  useEffect(() => {
    if (currentPathRef.current !== pathname) {
      currentPathRef.current = pathname;
      // Fade out smoothly once new route is mounted
      hideLoader(400);
    }
  }, [pathname, searchParams, hideLoader]);

  // 3. Link Click Interceptor for Instant Preloader Feedback on Every Navigation
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      // Find closest anchor tag
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      const targetAttr = target.getAttribute("target");

      // Skip external links, new tabs, anchors, and tel/mailto
      if (
        !href ||
        targetAttr === "_blank" ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        href.startsWith("#")
      ) {
        return;
      }

      // Check if it navigates to a different path
      const currentPath = window.location.pathname;
      const targetPath = href.split("?")[0].split("#")[0];

      if (targetPath && targetPath !== currentPath) {
        showLoader();
      }
    };

    document.addEventListener("click", handleLinkClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleLinkClick, { capture: true });
    };
  }, [showLoader]);

  return (
    <div
      className={`${styles.preloaderOverlay} ${visible ? styles.visible : styles.hidden}`}
      aria-hidden={!visible}
    >
      <div className={styles.centerBox}>
        <div className={styles.spinnerContainer}>
          <div className={styles.pulseGlow} />
          <div className={styles.spinnerRing} />
          <div className={styles.logoWrapper}>
            <Image
              src="/favicon.png"
              alt="BuildsWebs"
              width={38}
              height={38}
              priority
              className={styles.logoImage}
            />
          </div>
        </div>

        <div className={styles.trackWrapper}>
          <div className={styles.progressTrack}>
            <div className={styles.progressBar} />
          </div>
          <span className={styles.brandLabel}>BuildsWebs</span>
        </div>
      </div>
    </div>
  );
}
