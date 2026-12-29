import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";

export const metadata: Metadata = {
  title: "Google Business Profile Setup & Management India | BuildsWebs",
  description:
    "Professional Google Business Profile setup, verification, suspension assistance, and continuous local SEO management for Indian businesses to dominate Google Maps.",
  alternates: {
    canonical: "https://www.buildswebs.com/services/google-business-profile",
  },
};

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20audit%20of%20my%20Google%20Business%20Profile.";
const CALL_URL = "tel:+918287593102";

export default function GbpPage() {
  return (
    <main className="sp">
      {/* ── 1. Hero Section ── */}
      <div className="sp-hero">
        <div className="wrap">
          <div className="sp-hero-split">
            <div>
              <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Google Business Profile" },
            ]}
          />
          <p className="kicker">Google Maps Optimization &amp; Protection</p>
          <h1>Google Business Profile Setup, Verification &amp; Management</h1>
          <p className="lead">
            Your Google Business Profile is your digital storefront on Google Maps.
            We handle official verification, primary category strategy, regular photo
            and post updates, and review workflows so your listing ranks at the top
            and turns nearby searches into direct phone calls and enquiries.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Official Verification Guidance</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Spam &amp; Suspension Shield</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Continuous Weekly Activity</span>
            </span>
          </div>

          <div className="actions">
            <a
              className="btn"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get a free audit</span>
              <span aria-hidden="true">→</span>
            </a>
            <a className="btn alt" href={CALL_URL}>
              Call +91 82875 93102
            </a>
          </div>
            </div>
            <div className="sp-hero-visual">
              <Image
                src="/images/services/google-business-profile-optimization.svg"
                alt="Verified Google Business Profile listing interface with call and direction actions"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Why GBP Matters ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Local Conversion Hub</p>
            <h2>Your Google Map listing decides whether a customer calls you or a competitor</h2>
            <p className="intro">
              When people search on their smartphones, they rarely scroll past the top 3 Map listings. If your profile is unverified, missing photos, filled with wrong hours, or neglected with zero recent posts, Google deprioritizes your listing. We turn your profile into an active, high-ranking lead magnet.
            </p>
          </div>

          <div className="list">
            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3>Top-3 Map Placement</h3>
              <p>
                Proper category hierarchy and consistent activity push your profile into the local 3-pack where 70%+ of commercial calls originate.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3>Suspension &amp; Policy Protection</h3>
              <p>
                Google algorithm updates frequently flag or suspend profiles with subtle name or address changes. We keep your profile safe and fully compliant.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <h3>Direct WhatsApp &amp; Call Enquiries</h3>
              <p>
                We set up verified messaging links, primary phone numbers, and interactive service menus so customers connect instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. What is Included ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Core Deliverables</p>
            <h2>What is included in Google Business Profile management</h2>
            <p className="intro">
              Everything required to establish, protect, and scale your local presence on Google Maps.
            </p>
          </div>

          <div className="list">
            {[
              {
                title: "Profile Setup & Video/OTP Verification",
                desc: "We set up or claim your listing and assist with Google's video, postcard, or email verification procedures.",
              },
              {
                title: "Primary & Secondary Category Strategy",
                desc: "Category selection is the #1 ranking factor. We choose the optimal primary and secondary categories tailored to high-volume local searches.",
              },
              {
                title: "Geo-Tagged Photos & Visual Assets",
                desc: "We upload real, high-resolution interior, exterior, team, and product photos with geo-location metadata to signal local authenticity.",
              },
              {
                title: "Weekly Google Posts & Announcements",
                desc: "Regular promotional updates, event notices, and seasonal offers that signal to Google that your business is open, active, and thriving.",
              },
              {
                title: "Review Management & Guidelines Compliance",
                desc: "We draft thoughtful, professional responses to positive and negative reviews while setting up review link workflows for your staff.",
              },
              {
                title: "Insights & Actionable Call Analytics",
                desc: "Monthly tracking of direct phone calls, website clicks, direction requests, and search impressions that show real ROI.",
              },
            ].map((i) => (
              <div className="item" key={i.title}>
                <div>
                  <h3>{i.title}</h3>
                  <p>{i.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Process ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Management Lifecycle</p>
            <h2>How we manage your Google Business Profile</h2>
            <p className="intro">
              From day one claiming to ongoing monthly optimizations that keep you in the top 3 spots.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3 className="step-title">Profile Audit</h3>
              <p className="step-desc">
                We review your current status, address accuracy, duplicate listings, and competitor map rankings.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">02</div>
              <h3 className="step-title">Claim &amp; Verification</h3>
              <p className="step-desc">
                We complete official verification, clean up duplicate pins, and configure exact map coordinates.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">03</div>
              <h3 className="step-title">Optimization &amp; Media</h3>
              <p className="step-desc">
                We upload your services menu, write SEO-rich descriptions, and add high-quality geo-tagged photos.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">04</div>
              <h3 className="step-title">Weekly Maintenance</h3>
              <p className="step-desc">
                We publish weekly Google posts, respond to reviews, update holiday hours, and monitor for unauthorized edits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Who This Is For ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Who Needs This</p>
            <h2>Built for local store owners, clinics &amp; service businesses</h2>
            <p className="intro">
              Whether you welcome customers at an office or travel to serve clients across a city, a verified Google profile is non-negotiable.
            </p>
          </div>

          <ul className="tags">
            <li>Medical Clinics, Dentists &amp; Hospitals</li>
            <li>Coaching Classes &amp; Training Institutes</li>
            <li>Retail Shops &amp; Furniture Showrooms</li>
            <li>Automotive Repair &amp; Car Detailing</li>
            <li>Real Estate Agencies &amp; Site Offices</li>
            <li>Salons, Spas &amp; Wellness Centres</li>
            <li>Restaurants, Cafes &amp; Cloud Kitchens</li>
            <li>Home Services (Electricians, Plumbers, AC Repair)</li>
          </ul>
        </div>
      </section>

      {/* ── 6. FAQ Accordion ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Frequently Asked Questions</p>
            <h2>Common questions about Google Business Profile</h2>
            <p className="intro">
              Clear information to help you manage and protect your Google listing.
            </p>
          </div>

          <div style={{ maxWidth: "860px" }}>
            <details>
              <summary>Does Google charge a fee for a Google Business Profile?</summary>
              <p>
                No. Google does not charge for listing a business on Google Maps. You are paying BuildsWebs for professional setup, verification guidance, category strategy, weekly content posting, citation cleanup, and ongoing ranking management.
              </p>
            </details>

            <details>
              <summary>What happens if my profile gets suspended or disabled by Google?</summary>
              <p>
                Google suspensions usually happen because of suspicious address changes, mismatched business names, or guideline flags. We identify the exact policy trigger, assemble proof of your physical business (utility bills, GST certificate, signboard photos), and handle the formal reinstatement appeal with Google support.
              </p>
            </details>

            <details>
              <summary>Can I have a profile if I don&apos;t have a physical shop for customers?</summary>
              <p>
                Yes. If you operate a service-area business (such as home catering, repairs, or consulting where you visit customers), Google allows you to hide your physical street address and specify the cities and PIN codes you serve.
              </p>
            </details>

            <details>
              <summary>Can competitors edit my business details or suggest false changes?</summary>
              <p>
                Yes, Google Maps allows public users to suggest edits like “marked as closed” or changing phone numbers. Without active management, these edits can go live automatically. We monitor your profile weekly to reject spam edits and keep your data accurate.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── 7. Audit CTA & Related Services ── */}
      <AuditCta />
      <ServiceLinks exclude={["/services/google-business-profile"]} />
    </main>
  );
}
