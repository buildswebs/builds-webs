import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import AuditCta from "@/components/AuditCta";
import ContactForm from "@/components/ContactForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact Us | BuildsWebs – Digital Growth, SEO & Web Engineering",
  description:
    "Get in touch with BuildsWebs. Call +91 82875 93102, message on WhatsApp, or send a project inquiry. Based in Greater Noida, serving businesses across Delhi NCR and India.",
  alternates: { canonical: "https://www.buildswebs.com/contact" },
};

const PHONE_NUMBER = "+91 82875 93102";
const PHONE_TEL = "tel:+918287593102";
const WHATSAPP_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20BuildsWebs.";
const EMAIL_ADDRESS = "hello@buildswebs.com";
const EMAIL_MAILTO = "mailto:hello@buildswebs.com";
const ADDRESS_TEXT =
  "Plot No. 10, Knowledge Park III, Greater Noida, Uttar Pradesh 201306, India";
const GOOGLE_MAPS_DIRECTIONS =
  "https://maps.google.com/?q=Knowledge+Park+III,+Greater+Noida,+Uttar+Pradesh+201306";

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact BuildsWebs",
    url: "https://www.buildswebs.com/contact",
    description:
      "Contact BuildsWebs for local SEO, Google Ads, website design, and custom software engineering.",
    mainEntity: {
      "@type": "Organization",
      name: "BuildsWebs",
      url: "https://www.buildswebs.com",
      telephone: "+91-8287593102",
      email: "hello@buildswebs.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 10, Knowledge Park III",
        addressLocality: "Greater Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201306",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    },
  };

  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── 1. Page Hero Banner ── */}
      <div className="sp-hero">
        <div className="wrap">
          <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Contact Us" },
            ]}
          />
          <p className="kicker">Work With Us · Pan India &amp; NCR</p>
          <h1>Contact Us</h1>
          <p className="lead">
            We’re here to connect, collaborate, and engineer your digital growth.
            Whether you need a free written local SEO audit, a high-converting website,
            or bespoke software engineering, our team is ready to help.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Direct Engineer Access</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>2-Hour Business Response</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Zero-Pressure Advice</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── 2. Contact Section (2 Columns: Infobox + Formbox) ── */}
      <section className={styles.contactSection}>
        <div className="wrap">
          <div className={styles.contactGrid}>
            {/* Left Column: Contact Infobox */}
            <div className={styles.infobox}>
              <div className={styles.infoboxHead}>
                <span className="kicker">Work With Us</span>
                <h2 className={styles.infoboxTitle}>Contact Information</h2>
                <p className={styles.infoboxDesc}>
                  We’re here to connect, collaborate, and create high-performing digital
                  systems for your business.
                </p>
              </div>

              <div className={styles.contactCardList}>
                {/* 1. Phone */}
                <a href={PHONE_TEL} className={styles.contactRow}>
                  <div className={styles.rowIcon}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className={styles.rowContent}>
                    <span className={styles.rowLabel}>Call Us For Query</span>
                    <p className={styles.rowValue}>{PHONE_NUMBER}</p>
                    <p className={styles.rowSub}>Mon – Sat: 9:00 AM – 7:00 PM IST</p>
                  </div>
                </a>

                {/* 2. WhatsApp */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactRow}
                >
                  <div className={styles.rowIcon}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </div>
                  <div className={styles.rowContent}>
                    <span className={styles.rowLabel}>Message on WhatsApp</span>
                    <p className={styles.rowValue}>+91 82875 93102</p>
                    <p className={styles.rowSub}>Instant reply for free audits &amp; estimates</p>
                  </div>
                </a>

                {/* 3. Email */}
                <a href={EMAIL_MAILTO} className={styles.contactRow}>
                  <div className={styles.rowIcon}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div className={styles.rowContent}>
                    <span className={styles.rowLabel}>Email Us Anytime</span>
                    <p className={styles.rowValue}>{EMAIL_ADDRESS}</p>
                    <p className={styles.rowSub}>Send your project brief or RFP</p>
                  </div>
                </a>

                {/* 4. Location */}
                <div className={styles.contactRow}>
                  <div className={styles.rowIcon}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className={styles.rowContent}>
                    <span className={styles.rowLabel}>Visit Our Office</span>
                    <p className={styles.rowValue}>Greater Noida, Delhi NCR</p>
                    <p className={styles.rowSub}>{ADDRESS_TEXT}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Formbox */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── 3. Google Maps Section (style2 like Webbird) ── */}
      <section className={styles.mapSection}>
        <div className="wrap">
          <div className={styles.mapWrapper}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14030.83515403273!2d77.49121659999999!3d28.4623727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc1e028b12363%3A0x7d0eaef39b233a76!2sKnowledge%20Park%20III%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201306!5e0!3m2!1sen!2sin!4v1716500000000!5m2!1sen!2sin"
              title="BuildsWebs Office Location - Greater Noida, Delhi NCR"
              className={styles.mapIframe}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className={styles.mapCard}>
              <h3 className={styles.mapCardTitle}>BuildsWebs Headquarters</h3>
              <p className={styles.mapCardAddress}>
                Knowledge Park III, Greater Noida, Delhi NCR, UP 201306, India
              </p>
              <a
                href={GOOGLE_MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapCardLink}
              >
                <span>Get Directions on Google Maps</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Bottom Audit CTA ── */}
      <AuditCta />
    </main>
  );
}
