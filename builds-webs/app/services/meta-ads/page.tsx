import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";
import ServiceSchema from "@/components/ServiceSchema";

export const metadata: Metadata = {
  title: "Meta Ads Agency India | Instagram & Facebook Ads",
  description:
    "Instagram and Facebook Meta Ads for Indian businesses. Click-to-WhatsApp campaigns, local radius targeting, and CRM lead sync. Free audit.",
  alternates: { canonical: "https://www.buildswebs.com/services/meta-ads" },
};

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20run%20Instagram%20and%20Facebook%20Meta%20Ads%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

const META_ADS_FAQS = [
  {
    question: "Should I run Click-to-WhatsApp ads or Instant Lead Forms?",
    answer:
      "Click-to-WhatsApp ads work best for local services where customers want quick pricing or appointment availability. Instant Lead Forms with qualifying questions work well for real estate, coaching, and higher-ticket B2B offers.",
  },
  {
    question: "How much ad budget do I need for Instagram and Facebook Ads?",
    answer:
      "Most local businesses in India start with ₹10,000 to ₹25,000 per month paid directly to Meta, allowing enough daily impressions to test 2 to 3 creative hooks and optimize cost per lead.",
  },
  {
    question: "Why did boosting posts on Instagram not bring enquiries?",
    answer:
      "The Boost button optimizes for likes and profile visits, not qualified enquiries. Proper Meta Ads Manager campaigns use conversion objectives, custom audiences, pixel tracking, and structured offer hooks.",
  },
  {
    question: "Can Meta leads be sent automatically to WhatsApp and Google Sheets?",
    answer:
      "Yes. We connect your Meta Lead Forms and Click-to-WhatsApp campaigns to instant WhatsApp auto-replies and automatic Google Sheets or CRM logging.",
  },
];

export default function MetaAdsPage() {
  return (
    <main className="sp">
      <ServiceSchema
        name="Meta Ads Agency India"
        serviceType="Instagram & Facebook Advertising"
        description="Instagram and Facebook Meta Ads management for Indian businesses with Click-to-WhatsApp campaigns, local radius targeting, and CRM lead sync."
        url="https://www.buildswebs.com/services/meta-ads"
        faqs={META_ADS_FAQS}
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
              { label: "Meta Ads" },
            ]}
          />
          <p className="kicker">Instagram &amp; Facebook Lead Funnels</p>
          <h1>Meta Ads Built to Turn Local Scroll Into WhatsApp Enquiries</h1>
          <p className="lead">
            Reach customers across Instagram Reels, Stories, and Facebook Feeds within a strict
            city or pin-code radius around your business. We pair thumb-stopping creatives with
            Click-to-WhatsApp ads, Instant Lead Forms, and automated CRM sync.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Click-to-WhatsApp Campaigns</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>City &amp; Radius Geo-Targeting</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Meta Pixel &amp; CAPI Tracking</span>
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
                src="/images/services/meta-ads-funnels.svg"
                alt="Instagram and Facebook Meta Ads Click-to-WhatsApp lead funnel interface"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Why Meta Ads Work ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Demand Generation</p>
            <h2>Build local awareness and capture enquiries directly on WhatsApp</h2>
            <p className="intro">
              Boosting posts randomly wastes budget. We structure Meta Ad campaigns with clear
              offer positioning, local audience segmentation, and direct WhatsApp or instant form
              capture so every rupee is tracked against real enquiries.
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
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3>Hyper-Local Pin-Code Targeting</h3>
              <p>
                Show your ads strictly to people living or working within 3 km to 25 km of your
                clinic, coaching center, showroom, or restaurant.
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
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <h3>Click-to-WhatsApp &amp; Instant Forms</h3>
              <p>
                Send prospects straight into an automated WhatsApp conversation or pre-filled
                Meta lead form synced directly to your Google Sheets or CRM.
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
                  <path d="M3 3v18h18" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
              </div>
              <h3>Retargeting &amp; Conversion Tracking</h3>
              <p>
                Re-engage website visitors and video viewers with Meta Pixel and Conversions API
                setup so you pay for qualified leads, not empty impressions.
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
            <h2>Our 4-step Meta Ads process</h2>
          </div>
          <div className="steps">
            <div className="step">
              <span className="step-num">01</span>
              <h3 className="step-title">Audit</h3>
              <p className="step-desc">
                We review your past ad account, creatives, and local competitor offers to spot
                wasted spend.
              </p>
            </div>
            <div className="step">
              <span className="step-num">02</span>
              <h3 className="step-title">Plan</h3>
              <p className="step-desc">
                We structure audience radiuses, ad hooks, Meta Pixel events, and WhatsApp/CRM lead
                routing.
              </p>
            </div>
            <div className="step">
              <span className="step-num">03</span>
              <h3 className="step-title">Build</h3>
              <p className="step-desc">
                We launch multiple ad variations across Reels, Stories, and Feeds to find the
                lowest cost per enquiry.
              </p>
            </div>
            <div className="step">
              <span className="step-num">04</span>
              <h3 className="step-title">Review</h3>
              <p className="step-desc">
                We pause weak creatives, scale winning audiences, and review lead quality with you
                every week.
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
            <h2>Direct Meta billing plus transparent management</h2>
            <p className="intro">
              Your ad spend is paid directly to Meta from your own Business Manager account. We
              charge a clear monthly management fee based on campaign volume and creative testing.
            </p>
          </div>
          <div className="list">
            <div className="item">
              <h3>100% Direct Ad Spend</h3>
              <p>
                Pay Meta directly via card or UPI—no hidden percentage markups on your daily
                budget.
              </p>
            </div>
            <div className="item">
              <h3>Creative &amp; Copy Testing</h3>
              <p>
                Includes ad copy, offer hooks, lead-form setup, and automated WhatsApp/Google
                Sheets sync.
              </p>
            </div>
            <div className="item">
              <h3>Weekly Cost-Per-Lead Reports</h3>
              <p>
                Clear reporting on spend, clicks, WhatsApp enquiries, and lead quality.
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
            <h2>Common questions about Meta Ads</h2>
          </div>
          <div style={{ maxWidth: "860px" }}>
            {META_ADS_FAQS.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceLinks exclude={["/services/meta-ads"]} />
      <AuditCta
        heading="Want better leads from Instagram & Facebook?"
        body="We will review your ad account, creative hooks, and lead follow-up flow and show you how to cut wasted spend."
      />
    </main>
  );
}
