"use client";

import { useEffect, useRef } from "react";
import styles from "./HeroVideoSection.module.css";

const WA_AUDIT_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

export default function HeroVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  // Hardware-accelerated continuous RAF zoom-in scroll animation
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let running = true;
    let lastScrollY = -1;

    const tick = () => {
      if (!running) return;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      if (scrollY !== lastScrollY && videoRef.current) {
        lastScrollY = scrollY;
        const vh = window.innerHeight || 800;
        const progress = Math.min(1.5, Math.max(0, scrollY / vh));
        const currentScale = 1 + progress * 0.38;
        videoRef.current.style.transform = `scale(${currentScale.toFixed(4)})`;
      }
      requestAnimationFrame(tick);
    };

    const rafId = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className={styles.heroSection}>
      {/* ── 1. Full-Width Background Video with Scroll Zoom ── */}
      <div className={styles.videoWrapper}>
        <video
          ref={videoRef}
          src="/videos/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.bgVideo}
        />
      </div>

      {/* ── 2. Black Background Overlay ── */}
      <div className={styles.overlay} />

      {/* ── 3. Ultra-Clean Hero Content (2-Line Headline + CTAs) ── */}
      <div className={styles.contentWrap}>
        <div className={styles.contentBox}>
          {/* Crisp Pure White Headline in Exactly 2 Lines */}
          <h1 className={styles.heading}>
            We get local businesses found on Google,
            <br className={styles.lineBreak} />
            then turn searches{" "}
            <span className={styles.headingHighlight}>into enquiries.</span>
          </h1>

          {/* Action Buttons */}
          <div className={styles.actions}>
            <a
              href={WA_AUDIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              <span>Get a free audit</span>
              <span className={styles.btnArrow} aria-hidden="true">
                →
              </span>
            </a>
            <a href={CALL_URL} className={styles.btnSecondary}>
              Call +91 82875 93102
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
