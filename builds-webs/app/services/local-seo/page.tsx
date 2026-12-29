import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";
import ServiceSchema from "@/components/ServiceSchema";

export const metadata: Metadata = {
  title: "SEO Services & Local SEO Agency India",
  description:
    "SEO services and local SEO for Indian businesses. Rank higher on Google Search and Google Maps to capture nearby calls and enquiries. Free audit.",
  alternates: { canonical: "https://www.buildswebs.com/services/local-seo" },
};

const LOCAL_SEO_FAQS = [
  {
    question: "How long does it take to see results from local SEO?",
    answer:
      "In most competitive markets across India, noticeable rank improvements and call growth typically take between 60 to 90 days depending on starting authority, category competition, and citation accuracy.",
  },
  {
    question: "Do I need a website, or is a Google Business Profile enough?",
    answer:
      "While a verified Google Business Profile can get you into the map pack, having a fast, well-structured website significantly boosts your Map ranking authority.",
  },
  {
    question: "What is NAP consistency and why does it matter?",
    answer:
      "NAP stands for Name, Address, and Phone number. Conflicting addresses or outdated phone numbers across directories reduce Google's confidence in your business location and suppress rankings.",
  },
  {
    question: "Do you work with businesses outside Greater Noida and Delhi NCR?",
    answer:
      "Yes. While our headquarters are in Greater Noida, we run local SEO campaigns for clinics, academies, retailers, and service providers across all major cities in India.",
  },
];

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20local%20SEO%20audit%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

export default function LocalSeoPage() {
  return (
    <main className="sp">
      <ServiceSchema
        name="SEO Services & Local SEO Agency India"
        serviceType="Local SEO & Search Engine Optimization"
        description="SEO services and local SEO for Indian businesses to rank higher on Google Search and Google Maps and capture nearby calls and enquiries."
        url="https://www.buildswebs.com/services/local-seo"
        faqs={LOCAL_SEO_FAQS}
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
              { label: "Local SEO" },
            ]}
          />
          <p className="kicker">Local Search &amp; Map Dominance</p>
          <h1>Local SEO Services That Turn Nearby Searches into Enquiries</h1>
          <p className="lead">
            When high-intent customers in your city search for services you offer,
            Google shows only the top 3 Map listings and localized organic results.
            We optimize your listings, pages, and citations so your business ranks
            first when nearby buyers are ready to call or visit.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Google 3-Pack Map Dominance</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>100% White-Hat Optimization</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Transparent Monthly Reports</span>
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
                src="/images/services/local-seo-services.svg"
                alt="Local SEO map interface showing top 3 business listings and location pins"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Why Local SEO Matters ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Why Local SEO</p>
            <h2>Over 76% of people who search nearby visit a business within 24 hours</h2>
            <p className="intro">
              Local searchers have immediate commercial intent. They are not reading blogs—they are looking for a doctor, a coaching centre, a showroom, or a contractor right now. If your business is buried on page 2 or missing from Google Maps, those phone calls go straight to your local competitors.
            </p>
          </div>

          <div className="list">
            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3>Map 3-Pack Visibility</h3>
              <p>
                The top 3 map positions capture over 60% of all local mobile clicks. We optimize your location signals to help you claim these top spots.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3>Direct Phone Calls &amp; WhatsApp</h3>
              <p>
                We optimize your click-to-call buttons and WhatsApp chat links so mobile searchers can reach your team with a single tap.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3>Long-Term Trust &amp; Authority</h3>
              <p>
                Unlike paid ads that stop the second you pause your budget, organic local rankings provide steady, compounding enquiries month after month.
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
            <h2>What is included in our local SEO engineering</h2>
            <p className="intro">
              We fix the technical, on-page, and authority bottlenecks that prevent your business from appearing in search results.
            </p>
          </div>

          <div className="list">
            {[
              {
                title: "Local Keyword & Search Intent Research",
                desc: "We identify the exact search queries, geographic modifiers, and “near me” terms buyers use in your specific city and neighborhoods.",
              },
              {
                title: "Google Business Profile Sync & Optimization",
                desc: "We align your primary categories, service menus, operational hours, geo-tagged photos, and address coordinates with your website.",
              },
              {
                title: "Hyper-Local Landing Page Architecture",
                desc: "We craft targeted service pages built around each area you serve, structured with proper headings, metadata, and local schema markup.",
              },
              {
                title: "Citation Clean-up & Directory Distribution",
                desc: "We enforce 100% NAP (Name, Address, Phone) consistency across leading Indian directories like Justdial, Sulekha, IndiaMART, and YellowPages.",
              },
              {
                title: "Review Generation & Reputation Workflow",
                desc: "We implement systematic workflows to help you collect authentic 5-star Google reviews from satisfied customers without violating guidelines.",
              },
              {
                title: "Call Tracking & Monthly Growth Reports",
                desc: "Every month, you receive a transparent report detailing search impressions, keyword rank movements, direction requests, and phone calls.",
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
            <p className="kicker">Execution Framework</p>
            <h2>How we rank your local business</h2>
            <p className="intro">
              A systematic, step-by-step process designed to build lasting ranking power without shortcuts.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3 className="step-title">Local Presence Audit</h3>
              <p className="step-desc">
                We analyze your Google Business Profile, local citations, current rankings, and competitor strengths in your city.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">02</div>
              <h3 className="step-title">Technical &amp; On-Page Fixes</h3>
              <p className="step-desc">
                We fix crawl errors, implement LocalBusiness schema markup, and optimize titles and content for local keywords.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">03</div>
              <h3 className="step-title">Citation &amp; Authority Build</h3>
              <p className="step-desc">
                We establish consistent local directory citations, correct mismatched addresses, and set up review capture systems.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">04</div>
              <h3 className="step-title">Monthly Review &amp; Tuning</h3>
              <p className="step-desc">
                We review inbound call volume and search position changes with you each month and refine our targets accordingly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Who This Is For ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Target Businesses</p>
            <h2>Who our local SEO service is built for</h2>
            <p className="intro">
              We specialize in businesses where customers search and decide based on geographic location and neighborhood proximity.
            </p>
          </div>

          <ul className="tags">
            <li>Dental &amp; Medical Clinics</li>
            <li>Coaching Institutes &amp; Academies</li>
            <li>Real Estate Consultants &amp; Builders</li>
            <li>Retail Showrooms &amp; Stores</li>
            <li>Chartered Accountants &amp; Law Firms</li>
            <li>Architects &amp; Interior Designers</li>
            <li>Restaurants &amp; Banquet Halls</li>
            <li>Diagnostic Labs &amp; Hospitals</li>
          </ul>
        </div>
      </section>

      {/* ── 5.5 How Pricing Works ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">How Pricing Works</p>
            <h2>Monthly local SEO retainers with zero lock-in</h2>
            <p className="intro">
              Local SEO pricing depends on city competition, how many service pages or locations you want to rank, and the current condition of your website and citations.
            </p>
          </div>
          <div className="list">
            <div className="item">
              <h3>Single-Location Local Business</h3>
              <p>
                Covers Google Business Profile optimization, NAP citation cleanup, core service pages, and monthly call/ranking tracking.
              </p>
            </div>
            <div className="item">
              <h3>Multi-City or High-Competition Niches</h3>
              <p>
                Adds dedicated city/area landing pages, technical schema expansion, and ongoing content &amp; review workflows.
              </p>
            </div>
            <div className="item">
              <h3>Free Initial Audit First</h3>
              <p>
                We inspect your current rankings and competitors before quoting, and share a written list of fixes upfront.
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
            <h2>Common questions about local SEO</h2>
            <p className="intro">
              Straightforward answers to the questions business owners ask before getting started.
            </p>
          </div>

          <div style={{ maxWidth: "860px" }}>
            <details>
              <summary>How long does it take to see results from local SEO?</summary>
              <p>
                In most competitive markets across India, noticeable rank improvements and call growth typically take between 60 to 90 days. It depends on your starting authority, category competition, and citation accuracy. We do not promise fake overnight #1 rankings; what we deliver is a verifiable roadmap and consistent progress.
              </p>
            </details>

            <details>
              <summary>Do I need a website, or is a Google Business Profile enough?</summary>
              <p>
                While a verified Google Business Profile can get you into the map pack, having a fast, well-structured website significantly boosts your Map ranking authority. Google cross-references your website content with your Map listing to confirm your relevance for specific service keywords.
              </p>
            </details>

            <details>
              <summary>What is NAP consistency and why does it matter?</summary>
              <p>
                NAP stands for Name, Address, and Phone number. When Google finds conflicting addresses or outdated phone numbers on Justdial, Facebook, and directory sites, it loses confidence in your business location and suppresses your ranking. We audit and correct these inconsistencies across the web.
              </p>
            </details>

            <details>
              <summary>Do you work with businesses outside Greater Noida and Delhi NCR?</summary>
              <p>
                Yes. While our headquarters are in Greater Noida, we engineer local SEO campaigns for doctors, academies, retailers, and service providers across all major cities in India, including Mumbai, Bengaluru, Pune, Hyderabad, and Tier-2 growth hubs.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── 7. Audit CTA & Related Services ── */}
      <AuditCta />
      <ServiceLinks exclude={["/services/local-seo"]} />
    </main>
  );
}
