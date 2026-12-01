import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Get a Free Written Digital & Local SEO Audit | BuildsWebs",
  description:
    "Request a free written digital audit for your business. We review your Google Business Profile, website performance, and local search rankings. Delivered in 24 hours.",
  alternates: { canonical: "https://www.buildswebs.com/free-audit" },
  robots: {
    index: true,
    follow: true,
  },
};

const WA_AUDIT_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20written%20audit%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

export default function FreeAuditLandingPage() {
  return (
    <div className={styles.landingPage}>
      {/* ── Minimal Header (No Navigation Menu) ── */}
      <header className={styles.topBar}>
        <div className={`wrap ${styles.topBarInner}`}>
          <Link href="/" className={styles.logoWrap} aria-label="BuildsWebs Home">
            <Image
              src="/logo.svg"
              alt="BuildsWebs"
              width={160}
              height={44}
              priority
              className={styles.logoImg}
            />
          </Link>
          <div className={styles.topContact}>
            <span className={styles.topPhoneLabel}>Speak directly:</span>
            <a href={CALL_URL} className={styles.topPhoneLink}>
              +91 82875 93102
            </a>
          </div>
        </div>
      </header>

      {/* ── Main Hero Section ── */}
      <section className={styles.heroSection}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.badge}>Free Written Audit · 24-Hour Turnaround</div>

          <h1 className={styles.mainHeading}>
            Get a Free Written Digital Audit for Your Business
          </h1>

          <p className={styles.subHeading}>
            We review your Google Business Profile, website, and local search
            rankings — then send you an honest, written list of what is holding
            your business back. No automated PDF generators. No sales pressure.
          </p>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <a
              href={WA_AUDIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              <span>Get a free audit</span>
              <span aria-hidden="true">→</span>
            </a>

            <a href={CALL_URL} className={styles.secondaryBtn}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Call +91 82875 93102</span>
            </a>
          </div>

          <p className={styles.quickNote}>
            Takes 30 seconds to request · Send business name & city on WhatsApp
          </p>
        </div>
      </section>

      {/* ── The 3 Audit Deliverables ── */}
      <section className={styles.bulletsSection}>
        <div className="wrap">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>What Your Free Written Audit Covers</h2>
            <p className={styles.sectionSubtitle}>
              Three thorough checks performed manually by our growth engineers:
            </p>
          </div>

          <div className={styles.bulletsGrid}>
            {/* Bullet 1 */}
            <div className={styles.bulletCard}>
              <div className={styles.bulletNum}>01</div>
              <h3 className={styles.bulletTitle}>
                Google Business Profile & 3-Pack Check
              </h3>
              <p className={styles.bulletDesc}>
                We inspect your primary and secondary categories, service zones,
                and business description. We identify missing local ranking signals
                and find out why nearby competitors are showing in the Google Maps
                top 3 instead of you.
              </p>
              <ul className={styles.bulletList}>
                <li>Category accuracy & optimization gaps</li>
                <li>Map pin & service-area configuration</li>
                <li>Local review velocity & signal strength</li>
              </ul>
            </div>

            {/* Bullet 2 */}
            <div className={styles.bulletCard}>
              <div className={styles.bulletNum}>02</div>
              <h3 className={styles.bulletTitle}>
                Website & Mobile Conversion Inspection
              </h3>
              <p className={styles.bulletDesc}>
                We analyze your website on real mobile devices to uncover why visitors
                leave without contacting you. We check page loading speed, indexing
                health in Google Search Console, and mobile click-to-call friction.
              </p>
              <ul className={styles.bulletList}>
                <li>Mobile speed & Core Web Vitals checks</li>
                <li>Google crawlability & indexing status</li>
                <li>Conversion blockers on enquiry buttons</li>
              </ul>
            </div>

            {/* Bullet 3 */}
            <div className={styles.bulletCard}>
              <div className={styles.bulletNum}>03</div>
              <h3 className={styles.bulletTitle}>
                Search Terms & Competitor Visibility
              </h3>
              <p className={styles.bulletDesc}>
                We evaluate the exact phrases customers in your area type into Google
                when they are ready to buy. You get a side-by-side view of where you
                rank versus your top 3 local competitors, with a clear list of fixes.
              </p>
              <ul className={styles.bulletList}>
                <li>High-intent local keyword gap analysis</li>
                <li>Competitor rank comparison in your city</li>
                <li>Prioritized action roadmap to win search share</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust Signal Box ── */}
      <section className={styles.trustSection}>
        <div className="wrap">
          <div className={styles.trustBox}>
            <div className={styles.trustIcon} aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div className={styles.trustContent}>
              <h3 className={styles.trustHeading}>Our Honest Promise</h3>
              <p className={styles.trustText}>
                Based in Greater Noida, serving businesses in any city in India.
                No one can promise a ranking, and we will not. What we do
                promise is a clear, written list of what is holding your
                business back.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Simple 3-Step Process ── */}
      <section className={styles.processSection}>
        <div className="wrap">
          <h2 className={styles.processTitle}>How It Works</h2>
          <div className={styles.processGrid}>
            <div className={styles.processItem}>
              <span className={styles.processStep}>Step 1</span>
              <h4>Send your business details</h4>
              <p>Message us your business name, city, and website on WhatsApp.</p>
            </div>
            <div className={styles.processItem}>
              <span className={styles.processStep}>Step 2</span>
              <h4>We conduct the analysis</h4>
              <p>Our team audits your search visibility, website, and competitors.</p>
            </div>
            <div className={styles.processItem}>
              <span className={styles.processStep}>Step 3</span>
              <h4>Receive your written report</h4>
              <p>Get a concise, actionable report in 24 hours. Zero sales pitch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom Conversion Section ── */}
      <section className={styles.bottomCtaSection}>
        <div className="wrap">
          <div className={styles.bottomCtaCard}>
            <h2>Ready to see what is holding your business back?</h2>
            <p>
              Claim your written audit today. No strings attached, no credit card,
              and no aggressive sales calls.
            </p>
            <div className={styles.actionButtons}>
              <a
                href={WA_AUDIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <span>Get a free audit</span>
                <span aria-hidden="true">→</span>
              </a>
              <a href={CALL_URL} className={styles.secondaryBtn}>
                <span>Call +91 82875 93102</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Minimal Footer (No Navigation Menu Links) ── */}
      <footer className={styles.minimalFooter}>
        <div className={`wrap ${styles.minimalFooterInner}`}>
          <p className={styles.copyText}>
            &copy; {new Date().getFullYear()} BuildsWebs · Greater Noida, Uttar Pradesh, India
          </p>
          <div className={styles.legalLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

