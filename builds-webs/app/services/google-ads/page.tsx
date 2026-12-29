import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";
import ServiceSchema from "@/components/ServiceSchema";

export const metadata: Metadata = {
  title: "Google Ads & Meta Ads Agency India",
  description:
    "Google Ads and Meta Ads management for Indian businesses. High-intent search, call, and WhatsApp lead campaigns with full budget control. Free audit.",
  alternates: { canonical: "https://www.buildswebs.com/services/google-ads" },
};

const GOOGLE_ADS_FAQS = [
  {
    question: "How much should my business spend on Google Ads?",
    answer:
      "We recommend starting with an ad budget sufficient to generate at least 15 to 20 qualified clicks daily over 3 to 4 weeks. For most local services in India, this typically translates to ₹15,000 to ₹35,000 monthly in direct ad spend.",
  },
  {
    question: "Do I pay Google or BuildsWebs for the advertising budget?",
    answer:
      "You pay Google directly from your own card or net banking linked to your Google Ads account. BuildsWebs charges a transparent monthly campaign setup and management fee with zero hidden markups.",
  },
  {
    question: "Can Google Ads guarantee a specific number of sales or enquiries?",
    answer:
      "No agency can guarantee sales because conversions depend on your pricing, sales team responsiveness, and competitor offers. We guarantee putting your business in front of verified local searchers while eliminating junk traffic.",
  },
  {
    question: "How quickly can our ads start generating calls?",
    answer:
      "Once your account is set up and approved by Google (typically 24 to 48 hours), inbound phone calls and WhatsApp messages often begin arriving within 48 to 72 hours of live traffic.",
  },
];

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20audit%20of%20my%20Google%20Ads%20campaigns.";
const CALL_URL = "tel:+918287593102";

export default function GoogleAdsPage() {
  return (
    <main className="sp">
      <ServiceSchema
        name="Google Ads & Meta Ads Agency India"
        serviceType="Google Ads & Paid Search Management"
        description="Google Ads management for Indian businesses focused on phone calls, WhatsApp leads, and high-intent search enquiries with strict budget controls."
        url="https://www.buildswebs.com/services/google-ads"
        faqs={GOOGLE_ADS_FAQS}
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
              { label: "Google Ads" },
            ]}
          />
          <p className="kicker">High-Intent Customer Acquisition</p>
          <h1>Google Ads Management Focused on Calls, Leads &amp; Real Enquiries</h1>
          <p className="lead">
            Stop burning money on broad, irrelevant clicks. We build tightly controlled
            Google Search and Call-Only campaigns engineered to put your business in front
            of ready-to-buy customers in your area, with an agreed monthly spending cap
            that you control.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>You Pay Google Direct (No Markups)</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Negative Keyword Protection</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Call &amp; WhatsApp Tracking</span>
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
                src="/images/services/google-ads-campaigns.svg"
                alt="Google Ads campaign performance dashboard tracking search clicks, call leads, and budget cap"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Why Google Ads Matters ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">High-Intent Demand</p>
            <h2>Capture customers at the exact moment they need your service</h2>
            <p className="intro">
              Unlike social media ads where you interrupt people browsing photos, Google Search ads reach users who are actively typing commercial queries like “emergency root canal near me” or “corporate tax lawyer Noida”. By showing up at the top with an immediate call button, you capture hot leads before anyone else.
            </p>
          </div>

          <div className="list">
            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m4.93 4.93 4.24 4.24" />
                  <path d="m14.83 9.17 4.24-4.24" />
                  <path d="m14.83 14.83 4.24 4.24" />
                  <path d="m9.17 14.83-4.24 4.24" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <h3>Zero Wasted Spend</h3>
              <p>
                We add strict negative keywords daily to prevent you from paying for job seekers, free downloads, or irrelevant searchers.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3>Immediate Inbound Calls</h3>
              <p>
                Call assets and localized extensions connect customers directly to your sales or reception team from the search results page.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3>Total Budget Control</h3>
              <p>
                You determine your daily limit. We tune bids so your ad budget lasts all month without unexpected charges.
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
            <h2>What is included in Google Ads management</h2>
            <p className="intro">
              From full account architecture to conversion tracking and daily bid optimization.
            </p>
          </div>

          <div className="list">
            {[
              {
                title: "Dedicated Account Ownership & Setup",
                desc: "We configure your campaign inside your own Google Ads account, meaning you retain 100% data ownership and pay Google directly.",
              },
              {
                title: "High-Intent Commercial Keyword Selection",
                desc: "We focus on phrase-match and exact-match keywords that signal genuine buying intent rather than high-cost exploratory research.",
              },
              {
                title: "Negative Keyword Shield (Saves 25-40% of Budget)",
                desc: "We curate extensive negative keyword lists to filter out searches containing terms like “free”, “salary”, “syllabus”, or “sample”.",
              },
              {
                title: "Compelling Ad Copy & Call Assets",
                desc: "Clear, benefit-driven headlines with local trust signals, site links, structured snippets, and one-click phone call extensions.",
              },
              {
                title: "Landing Page Conversion Review",
                desc: "We ensure the landing page matching your ad is fast, mobile-responsive, and prominently features WhatsApp and call triggers.",
              },
              {
                title: "Weekly Optimization & Transparent Reporting",
                desc: "We adjust keyword bids, review search terms, test ad variations, and provide weekly summaries on spend, cost-per-lead, and enquiries.",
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
            <p className="kicker">Campaign Framework</p>
            <h2>How we launch and scale your ads</h2>
            <p className="intro">
              A disciplined, engineering-led approach to running profitable paid search campaigns.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3 className="step-title">Intent &amp; Competitor Audit</h3>
              <p className="step-desc">
                We analyze your competitors&apos; ad strategies, target keywords, and estimate monthly search volumes in your area.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">02</div>
              <h3 className="step-title">Campaign &amp; Conversion Build</h3>
              <p className="step-desc">
                We write ad copies, assemble negative lists, set location radiuses, and install Google Tag Manager tracking for calls.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">03</div>
              <h3 className="step-title">Launch &amp; Bid Calibration</h3>
              <p className="step-desc">
                We launch campaigns with manual CPC or smart bidding safeguards to monitor early search queries and verify lead quality.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">04</div>
              <h3 className="step-title">Scaling What Works</h3>
              <p className="step-desc">
                We funnel budget into top-converting keywords, eliminate underperforming queries, and steadily lower your cost-per-lead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Who This Is For ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Ideal Fit</p>
            <h2>Who should invest in Google Ads</h2>
            <p className="intro">
              Paid search works exceptionally well for businesses that have clear customer unit economics and want immediate leads.
            </p>
          </div>

          <ul className="tags">
            <li>Dental Implants &amp; Cosmetic Surgeons</li>
            <li>Real Estate Builders &amp; Commercial Leasing</li>
            <li>Coaching Classes (IIT-JEE, NEET, UPSC)</li>
            <li>High-Ticket Legal &amp; Corporate Advisory</li>
            <li>Emergency Home Repairs &amp; Pest Control</li>
            <li>B2B Machinery &amp; Industrial Equipment</li>
            <li>Luxury Home Renovation &amp; Architects</li>
          </ul>
        </div>
      </section>

      {/* ── 5.5 How Pricing Works ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">How Pricing Works</p>
            <h2>Direct ad spend plus a flat monthly management fee</h2>
            <p className="intro">
              Your ad budget goes 100% directly to Google—never marked up through agency invoices. Our management fee covers keyword research, ad copy, negative keyword protection, call tracking, and weekly optimization.
            </p>
          </div>
          <div className="list">
            <div className="item">
              <h3>1. Ad Budget You Control</h3>
              <p>
                Set your own daily or monthly spending cap directly inside your Google Ads billing account. Pause or scale anytime.
              </p>
            </div>
            <div className="item">
              <h3>2. Setup &amp; Tracking Included</h3>
              <p>
                Includes Google Tag Manager, call conversion tracking, WhatsApp click tracking, and negative keyword lists from day one.
              </p>
            </div>
            <div className="item">
              <h3>3. Transparent Monthly Retainer</h3>
              <p>
                Fixed monthly fee scaled to campaign count and city coverage, with weekly cost-per-lead reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. FAQ Accordion ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Frequently Asked Questions</p>
            <h2>Common questions about Google Ads</h2>
            <p className="intro">
              Transparent answers regarding ad spend, management fees, and realistic expectations.
            </p>
          </div>

          <div style={{ maxWidth: "860px" }}>
            <details>
              <summary>How much should my business spend on Google Ads?</summary>
              <p>
                We recommend starting with an ad budget sufficient to generate at least 15 to 20 qualified clicks daily over 3 to 4 weeks. For most local services in India, this typically translates to ₹15,000 to ₹35,000 monthly in direct ad spend. If your proposed budget is too small to yield meaningful data, we will tell you upfront.
              </p>
            </details>

            <details>
              <summary>Do I pay Google or BuildsWebs for the advertising budget?</summary>
              <p>
                You pay Google directly from your own debit card, credit card, or net banking linked to your Google Ads account. BuildsWebs charges a transparent monthly campaign setup and management fee. This ensures 100% transparency with zero hidden markups on your clicks.
              </p>
            </details>

            <details>
              <summary>Can Google Ads guarantee a specific number of sales or enquiries?</summary>
              <p>
                No agency can guarantee sales because conversions depend on your pricing, sales team responsiveness, and competitor offers. What BuildsWebs does guarantee is putting your business in front of genuine, verified searchers looking for your exact services while eliminating junk traffic.
              </p>
            </details>

            <details>
              <summary>How quickly can our ads start generating calls?</summary>
              <p>
                Once your account is set up and approved by Google (typically 24 to 48 hours), your ads go live immediately. Inbound phone calls and WhatsApp messages often begin arriving within the first 48 to 72 hours of live traffic.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── 7. Audit CTA & Related Services ── */}
      <AuditCta />
      <ServiceLinks exclude={["/services/google-ads"]} />
    </main>
  );
}
