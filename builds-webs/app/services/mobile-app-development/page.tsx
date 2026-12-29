import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";
import ServiceSchema from "@/components/ServiceSchema";

export const metadata: Metadata = {
  title: "Mobile App Development Company India",
  description:
    "Android, iOS, and cross-platform mobile app development for Indian businesses. Booking apps, field-staff tools, and UPI payments. Free audit.",
  alternates: {
    canonical: "https://www.buildswebs.com/services/mobile-app-development",
  },
};

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20discuss%20mobile%20app%20development%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

const MOBILE_FAQS = [
  {
    question: "How long does a mobile app take to build?",
    answer:
      "A focused MVP or customer booking app typically takes 4 to 8 weeks from wireframes to Play Store and App Store submission. More complex multi-role apps with custom admin panels take 8 to 12 weeks.",
  },
  {
    question: "Should we build Android only, iOS too, or a Progressive Web App (PWA)?",
    answer:
      "If most of your customers use mid-range Android phones and you want zero install friction, a hybrid PWA or cross-platform Android + iOS app works best. We recommend the simplest option that fits your budget and workflow.",
  },
  {
    question: "Can the app connect with our existing website, CRM, and UPI payments?",
    answer:
      "Yes. We build shared REST/GraphQL APIs so your mobile app, website, and admin dashboard stay synced in real time, with Razorpay/Stripe/UPI checkout and WhatsApp notifications.",
  },
  {
    question: "Do you handle Google Play Store and Apple App Store publishing?",
    answer:
      "Yes. We help you set up your developer accounts in your company name, prepare store screenshots and compliance disclosures, and publish the production builds.",
  },
];

export default function MobileAppDevelopmentPage() {
  return (
    <main className="sp">
      <ServiceSchema
        name="Mobile App Development Company India"
        serviceType="Mobile App Development"
        description="Android, iOS, and cross-platform mobile app development for Indian businesses including booking apps, student portals, field-staff tools, and UPI payments."
        url="https://www.buildswebs.com/services/mobile-app-development"
        faqs={MOBILE_FAQS}
      />

      {/* ── 1. Hero Section ── */}
      <div className="sp-hero">
        <div className="wrap">
          <div className="sp-hero-split">
            <div>
              <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Mobile App Development" },
            ]}
          />
          <p className="kicker">Android, iOS &amp; Cross-Platform Apps</p>
          <h1>Mobile App Development for Indian Businesses</h1>
          <p className="lead">
            We design and engineer fast Android, iOS, and Progressive Web Apps (PWAs) for
            Indian businesses—from patient and student portals to field-staff tracking,
            WhatsApp notifications, and UPI-enabled checkout flows.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Android &amp; iOS Ready</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>UPI, Razorpay &amp; Stripe Payments</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Admin Panel &amp; API Sync</span>
            </span>
          </div>

          <div className="actions">
            <a
              className="btn"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get a free app audit</span>
              <span aria-hidden="true">→</span>
            </a>
            <a className="btn alt" href={CALL_URL}>
              Call +91 82875 93102
            </a>
          </div>
            </div>
            <div className="sp-hero-visual">
              <Image
                src="/images/services/mobile-app-development.svg"
                alt="Mobile app UI interface for Android and iOS customer bookings and UPI checkout"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. What We Build ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Practical Mobile Engineering</p>
            <h2>Apps designed around real daily workflows—not bloated templates</h2>
            <p className="intro">
              Whether your customers need to book appointments and reorder on their phones, or
              your staff needs a reliable mobile tool for attendance, site visits, or order
              dispatch, we build clean apps connected directly to your backend and admin panel.
            </p>
          </div>

          <div className="list">
            <div className="item">
              <div className="item-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
              </div>
              <h3>Customer Booking &amp; Ordering Apps</h3>
              <p>
                Android and iOS apps for clinics, coaching institutes, salons, and retail stores
                with one-tap slot booking, order history, and UPI/Razorpay payments.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>Field-Staff &amp; Operations Apps</h3>
              <p>
                Role-based mobile tools for sales reps, technicians, and delivery teams to log
                visits, capture photos, update lead status, and sync with your admin dashboard.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h3>Cross-Platform Hybrid PWAs</h3>
              <p>
                Installable Progressive Web Apps that run smoothly on everyday Android devices
                with offline caching, push notifications, and zero app-store friction.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <h3>Admin Panel, Push Alerts &amp; WhatsApp Sync</h3>
              <p>
                Manage users, orders, and content from a dedicated web admin panel with automated
                push alerts and WhatsApp Business notifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. How We Work (4-Step Process) ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">How We Work</p>
            <h2>Our 4-step mobile app delivery process</h2>
          </div>
          <div className="steps">
            <div className="step">
              <span className="step-num">01</span>
              <h3 className="step-title">Audit &amp; Scope</h3>
              <p className="step-desc">
                We review your customer workflow and decide whether Android, iOS, or a PWA gives
                the best ROI.
              </p>
            </div>
            <div className="step">
              <span className="step-num">02</span>
              <h3 className="step-title">Plan &amp; Wireframe</h3>
              <p className="step-desc">
                You get clear screen flows, database structure, and fixed milestone pricing before
                development begins.
              </p>
            </div>
            <div className="step">
              <span className="step-num">03</span>
              <h3 className="step-title">Build &amp; Integrate</h3>
              <p className="step-desc">
                We build the mobile app, web admin panel, UPI payments, and WhatsApp/push alerts
                with weekly test builds.
              </p>
            </div>
            <div className="step">
              <span className="step-num">04</span>
              <h3 className="step-title">Launch &amp; Review</h3>
              <p className="step-desc">
                We publish to Google Play and Apple App Store, monitor crashes and speed, and
                hand over full source code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. How Pricing Works ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">How Pricing Works</p>
            <h2>Transparent app development costs based on scope</h2>
            <p className="intro">
              Mobile app pricing depends on platforms (Android, iOS, or both), user roles,
              payment integrations, and whether a custom admin panel is needed.
            </p>
          </div>
          <div className="list">
            <div className="item">
              <h3>Progressive Web App (PWA)</h3>
              <p>
                Lowest cost and fastest launch—runs in the browser and installs on Android/iOS
                home screens without store fees.
              </p>
            </div>
            <div className="item">
              <h3>Cross-Platform App (Android + iOS)</h3>
              <p>
                One shared codebase for both stores with native-feel UI, push alerts, and UPI
                checkout, billed in clear project milestones.
              </p>
            </div>
            <div className="item">
              <h3>Full App + Admin &amp; CRM Suite</h3>
              <p>
                Includes customer app, staff/driver app, web admin dashboard, and automated
                WhatsApp/invoice workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. FAQ Accordion ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Frequently Asked Questions</p>
            <h2>Common questions about mobile app development</h2>
          </div>
          <div style={{ maxWidth: "860px" }}>
            {MOBILE_FAQS.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceLinks exclude={["/services/mobile-app-development"]} />
      <AuditCta
        heading="Planning a mobile app for your business?"
        body="Share what your customers or staff need to do on mobile. We will suggest the simplest architecture—native, cross-platform, or PWA—without over-engineering."
      />
    </main>
  );
}
