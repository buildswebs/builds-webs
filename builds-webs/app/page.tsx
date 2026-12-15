import type { Metadata } from "next";
import Link from "next/link";
import AuditCta from "@/components/AuditCta";
import HeroVideoSection from "@/components/HeroVideoSection";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "BuildsWebs | Local SEO, Web Development & Custom Software Services India",
  description:
    "BuildsWebs is a digital growth and development agency in Greater Noida. We help Indian businesses scale with local SEO, Google Ads, high-performance websites, and bespoke custom software engineering.",
  alternates: { canonical: "https://www.buildswebs.com/" },
};

const WA_AUDIT_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business.";

export default function HomePage() {
  return (
    <>
      {/* ── 1. Hero Video Section (Pleo-Style 90vh Full-Width, Scroll Zoom, Transparent Nav) ── */}
      <HeroVideoSection />

      {/* ── 2. Our Approach (Exact Copy from buildswebs.com) ── */}

      {/* ── 3. Our Approach (Exact Copy from buildswebs.com) ── */}
      <section id="approach" className={styles.approachSection}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>Our Approach</p>
          <h2 className={styles.sectionTitle}>
            A website is not the goal. More enquiries are.
          </h2>
          <p className={styles.sectionIntro}>
            Most agencies sell a website or an app and hand it over at launch. We
            start from the result you need and work backwards.
          </p>

          <div className={styles.twoColGrid}>
            <div className={styles.approachCard}>
              <h3 className={styles.cardHead}>What most agencies sell</h3>
              <p className={styles.cardText}>
                A website or an app, delivered on a date. After launch, getting
                customers to it is your problem.
              </p>
            </div>

            <div className={styles.approachCardUs}>
              <h3 className={styles.cardHeadUs}>What we do</h3>
              <p className={styles.cardText}>
                We look at how customers in your area search, fix what keeps you
                from appearing, and keep checking whether enquiries are actually
                coming in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. What We Do (Connected Workflow Tree in Theme Color) ── */}
      <section id="services" className={styles.servicesSection}>
        <div className={styles.workflowInner}>
          {/* Left Column: Heading, Context & CTA */}
          <div className={styles.workflowLeft}>
            <p className={styles.kicker}>What We Offer</p>
            <h2 className={styles.workflowHeading}>
              Digital Growth &amp; Engineering Services
            </h2>
            <p className={styles.workflowDesc}>
              We engineer an interconnected system—attracting high-intent nearby buyers through local search and ads, converting them with fast web experiences, and streamlining operations with custom software.
            </p>

            <div className={styles.workflowPills}>
              <div className={styles.workflowPill}>
                <span className={styles.workflowPillDot} />
                <span>Customer Acquisition (SEO, Maps, Ads &amp; WhatsApp)</span>
              </div>
              <div className={styles.workflowPill}>
                <span className={styles.workflowPillDot} />
                <span>Digital Systems (Design, Ecommerce &amp; Custom Apps)</span>
              </div>
            </div>

            <div style={{ marginTop: "8px" }}>
              <a
                href={WA_AUDIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimary}
              >
                <span>Get a free audit</span>
                <span style={{ marginLeft: "8px" }} aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Column: 6-Card Tree/Workflow Structure in Solid Theme Colors (No Gradients) */}
          <div className={styles.workflowGrid}>
            {[
              {
                title: "Local SEO & Maps",
                desc: "Top 3 Google Maps rankings and local organic search optimization so nearby customers find you first.",
                href: "/services/local-seo",
                bg: "#9400D3",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
              },
              {
                title: "Google & Meta Ads",
                desc: "High-intent search campaigns and targeted social funnels engineered to generate qualified enquiries.",
                href: "/services/google-ads",
                bg: "#7A00AD",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m4.93 4.93 4.24 4.24" />
                    <path d="m14.83 9.17 4.24-4.24" />
                    <path d="m14.83 14.83 4.24 4.24" />
                    <path d="m9.17 14.83-4.24 4.24" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                ),
              },
              {
                title: "WhatsApp Marketing",
                desc: "Instant lead capture, quick replies, and automated follow-up funnels on the number customers already use.",
                href: "/services/whatsapp-automation",
                bg: "#5E1299",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                ),
              },
              {
                title: "UI/UX & Landing Pages",
                desc: "High-converting wireframes, fast single-purpose pages, and responsive design systems built to maximize conversions.",
                href: "/services/website-design",
                bg: "#8B2FC9",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                ),
              },
              {
                title: "Ecommerce Platforms",
                desc: "Fast online stores with secure checkout, payment integrations, catalog management, and automated order handling.",
                href: "/services/ecommerce-development",
                bg: "#4B0082",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="21" r="1" />
                    <circle cx="19" cy="21" r="1" />
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                  </svg>
                ),
              },
              {
                title: "Custom Web Apps & CRM",
                desc: "Full-stack web software, administrative dashboards, and custom CRM systems tailored to scale your operations.",
                href: "/services/custom-software",
                bg: "#A020F0",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                    <line x1="14" y1="4" x2="10" y2="20" />
                  </svg>
                ),
              },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className={styles.flowCard}
                style={{
                  backgroundColor: card.bg,
                  color: "#ffffff",
                  borderRadius: "20px",
                  padding: "24px 22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: "180px",
                  textDecoration: "none",
                  boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
                }}
              >
                <div className={styles.flowCardContent}>
                  <h3
                    className={styles.flowCardTitle}
                    style={{
                      color: "#ffffff",
                      fontSize: "18px",
                      fontWeight: 700,
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={styles.flowCardDesc}
                    style={{
                      color: "rgba(255, 255, 255, 0.92)",
                      fontSize: "13.5px",
                      lineHeight: 1.55,
                      margin: "8px 0 0 0",
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
                <div
                  className={styles.flowCardFooter}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "18px",
                  }}
                >
                  <span
                    className={styles.flowCardLink}
                    style={{
                      color: "#ffffff",
                      fontSize: "13px",
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span>Explore {card.title}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                  <div
                    className={styles.flowIconWrap}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: "rgba(255, 255, 255, 0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffffff",
                    }}
                  >
                    {card.icon}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. How We Work (Exact Copy from buildswebs.com, No Broken 123) ── */}
      <section id="process" className={styles.processSection}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>Process</p>
          <h2 className={styles.sectionTitle}>How we work</h2>
          <p className={styles.sectionIntro}>
            Our proven 4-step process to get you found and generating enquiries.
          </p>

          <div className={styles.processGrid}>
            <div className={styles.processCard}>
              <div className={styles.processNum}>01</div>
              <h3 className={styles.processCardTitle}>Audit</h3>
              <p className={styles.processCardDesc}>
                We review your Google Business Profile, website and the searches
                your customers use.
              </p>
            </div>

            <div className={styles.processCard}>
              <div className={styles.processNum}>02</div>
              <h3 className={styles.processCardTitle}>Plan</h3>
              <p className={styles.processCardDesc}>
                You get a written list of fixes, ordered by what is likely to bring
                the most enquiries.
              </p>
            </div>

            <div className={styles.processCard}>
              <div className={styles.processNum}>03</div>
              <h3 className={styles.processCardTitle}>Build</h3>
              <p className={styles.processCardDesc}>
                We fix listings, pages and ads, and set up WhatsApp so enquiries
                reach you quickly.
              </p>
            </div>

            <div className={styles.processCard}>
              <div className={styles.processNum}>04</div>
              <h3 className={styles.processCardTitle}>Review</h3>
              <p className={styles.processCardDesc}>
                We go through the enquiries with you each month and change what is
                not working.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Built for businesses that customers search for by area ── */}
      <section className={styles.audienceSection}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>Target Industries</p>
          <h2 className={styles.sectionTitle}>
            Built for businesses that customers search for by area
          </h2>
          <ul className={styles.audienceTags}>
            <li className={styles.audienceTag}>Clinics</li>
            <li className={styles.audienceTag}>Coaching institutes</li>
            <li className={styles.audienceTag}>Real estate consultants</li>
            <li className={styles.audienceTag}>Restaurants</li>
            <li className={styles.audienceTag}>Small and local businesses</li>
          </ul>
          <p className={styles.audienceNote}>
            Based in Greater Noida, serving businesses in any city in India. No
            one can promise a ranking, and we will not. What we do promise is a
            clear, written list of what is holding your business back.
          </p>
        </div>
      </section>

      {/* ── 7. Get a free digital audit (Exact Copy from buildswebs.com) ── */}
      <AuditCta />
    </>
  );
}
