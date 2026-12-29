import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";
import ServiceSchema from "@/components/ServiceSchema";

export const metadata: Metadata = {
  title: "Website Development Company in India",
  description:
    "Fast, mobile-first website development for Indian businesses. Dedicated service pages, local SEO, and WhatsApp lead capture. Get a free audit.",
  alternates: { canonical: "https://www.buildswebs.com/services/website-design" },
};

const WEB_FAQS = [
  {
    question: "How long does a custom business website take to launch?",
    answer:
      "A standard 5-to-10 page conversion-focused business website typically takes 2 to 3 weeks from initial discovery to final launch. Larger multi-service or custom web platforms take 4 to 6 weeks.",
  },
  {
    question: "Will I own the source code, design, and domain?",
    answer:
      "Yes, absolutely. On project sign-off and final payment, you own 100% of the design, custom code, written content, and assets. We register your domain and hosting in your own company name.",
  },
  {
    question: "Can you redesign my existing website without losing current Google rankings?",
    answer:
      "Yes. During a redesign, we map all old URLs to the new pages using 301 redirects, preserve established meta titles, and improve page speed so your search rankings remain intact and improve.",
  },
  {
    question: "Will I be able to edit text and add blog articles myself?",
    answer:
      "Yes. We implement clean content management systems (such as headless CMS or simple admin interfaces) and provide a concise walkthrough so your staff can update info or post articles easily.",
  },
];

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20discuss%20a%20website%20design%20project%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

export default function WebsiteDesignPage() {
  return (
    <main className="sp">
      <ServiceSchema
        name="Website Development Company in India"
        serviceType="Website Design & Development"
        description="Fast, mobile-first website development for Indian businesses with dedicated service pages, local SEO, and WhatsApp lead capture."
        url="https://www.buildswebs.com/services/website-design"
        faqs={WEB_FAQS}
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
              { label: "Website Design" },
            ]}
          />
          <p className="kicker">Conversion-Focused Web Engineering</p>
          <h1>Website Development for Indian Businesses That Want More Enquiries</h1>
          <p className="lead">
            A website is not an art project—it is your 24/7 commercial front desk.
            We engineer lightning-fast, mobile-first websites with clean layouts,
            dedicated pages for each service, and frictionless WhatsApp and call
            triggers so casual visitors become qualified leads.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Sub-2-Second Load Times</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>100% Mobile Responsive Architecture</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Built-in Technical SEO</span>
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
                src="/images/services/website-development-mockup.svg"
                alt="Responsive desktop and mobile business website mockup"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Why Website Architecture Matters ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Conversion Engineering</p>
            <h2>Over 80% of local visitors will leave a website that takes longer than 3 seconds to load</h2>
            <p className="intro">
              Most agency websites are heavy, bloated with unused plugins, and look confusing on smartphones. If a prospective client arrives from Google and cannot find your phone number, service list, or pricing in 5 seconds, they bounce back to search and click your competitor. We fix the leaks in your customer funnel.
            </p>
          </div>

          <div className="list">
            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M3 9h18" />
                  <path d="M9 21V9" />
                </svg>
              </div>
              <h3>Service-Specific Architecture</h3>
              <p>
                One dedicated, informative page per service instead of a single crowded homepage. This allows Google to index each offering individually.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3>Core Web Vitals &amp; Speed</h3>
              <p>
                Engineered with clean modern web frameworks to score 90+ on Google PageSpeed Insights, boosting organic rankings and conversions.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3>100% Code &amp; Asset Ownership</h3>
              <p>
                You retain complete, unrestricted ownership of your domain, codebase, copy, and visual assets upon project completion.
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
            <h2>What is included in our website design packages</h2>
            <p className="intro">
              End-to-end web development with zero templates and zero shortcut builders.
            </p>
          </div>

          <div className="list">
            {[
              {
                title: "UI/UX Planning & Customer Journey Wireframes",
                desc: "We organize your content structure, navigation hierarchy, and call-to-actions around what your real buyers need to make a decision.",
              },
              {
                title: "Mobile-First Custom Design & Development",
                desc: "Every layout is custom designed to look polished and load flawlessly across iPhones, Android smartphones, tablets, and desktop displays.",
              },
              {
                title: "Dedicated Landing Pages for Each Service",
                desc: "We write and build specific pages for each service you offer, targeting the exact search queries nearby customers use on Google.",
              },
              {
                title: "Technical SEO & Schema Markup Integration",
                desc: "Clean semantic HTML, OpenGraph social sharing meta tags, XML sitemaps, robots.txt, and LocalBusiness schema markup built-in from launch.",
              },
              {
                title: "Instant WhatsApp & Click-to-Call Triggers",
                desc: "Prominent mobile contact triggers that open WhatsApp with a pre-filled enquiry message or dial your direct business telephone line.",
              },
              {
                title: "Handover, Training & Ongoing Reliability",
                desc: "We provide complete access credentials, admin documentation, and training so you can make simple text updates whenever you want.",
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
            <p className="kicker">Build Lifecycle</p>
            <h2>How we build your high-converting website</h2>
            <p className="intro">
              A transparent 4-stage delivery process with fixed timelines and zero guesswork.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3 className="step-title">Discovery &amp; Sitemap</h3>
              <p className="step-desc">
                We review your services, competitors, and target audience to design a high-converting site architecture.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">02</div>
              <h3 className="step-title">Design &amp; Copywriting</h3>
              <p className="step-desc">
                We write clear, plain-spoken service copy and design clean UI layouts in our white theme for your review.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">03</div>
              <h3 className="step-title">Development &amp; Speed Test</h3>
              <p className="step-desc">
                We code your site using modern, fast web standards, hook up analytics, and verify sub-2-second load times.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">04</div>
              <h3 className="step-title">Launch &amp; Google Indexing</h3>
              <p className="step-desc">
                We launch on your domain, submit your sitemap to Google Search Console, and verify live enquiry forms.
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
            <h2>Built for businesses ready to upgrade their digital image</h2>
            <p className="intro">
              If your current website looks dated, fails on mobile phones, or produces zero enquiries, it is costing you business every single week.
            </p>
          </div>

          <ul className="tags">
            <li>Medical Clinics &amp; Speciality Hospitals</li>
            <li>Consulting &amp; Corporate Advisory Practices</li>
            <li>Architectural &amp; Real Estate Firms</li>
            <li>Premium Coaching &amp; Higher Education Academies</li>
            <li>Manufacturing &amp; B2B Industrial Suppliers</li>
            <li>Modern Retailers &amp; Lifestyle Brands</li>
          </ul>
        </div>
      </section>

      {/* ── 5.5 How Pricing Works ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Transparent Pricing</p>
            <h2>How website development pricing works</h2>
            <p className="intro">
              Cost depends on page count, custom copywriting, CMS setup, and third-party integrations. See our full{" "}
              <Link href="/blog/website-cost-in-india" style={{ color: "var(--primary)", textDecoration: "underline" }}>
                2026 Website Cost in India guide
              </Link>{" "}
              or review typical ranges below:
            </p>
          </div>
          <div className="list">
            <div className="item">
              <h3>Landing Page (1 Page)</h3>
              <p>
                Typically ₹5,000 – ₹15,000. Ideal for Google/Meta Ad campaigns, single-service launches, and fast WhatsApp lead capture.
              </p>
            </div>
            <div className="item">
              <h3>Business Website (5–10 Pages)</h3>
              <p>
                Typically ₹10,000 – ₹40,000. Built for clinics, coaching centers, real estate, and local services with SEO-ready service pages.
              </p>
            </div>
            <div className="item">
              <h3>Custom &amp; Multi-Location Platforms</h3>
              <p>
                Scoped per project based on CMS, booking flows, or payment gateways, with fixed milestone pricing agreed upfront.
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
            <h2>Common questions about website design</h2>
            <p className="intro">
              Everything you need to know about timelines, domains, and ownership.
            </p>
          </div>

          <div style={{ maxWidth: "860px" }}>
            <details>
              <summary>How long does a custom business website take to launch?</summary>
              <p>
                A standard 5-to-10 page conversion-focused business website typically takes 2 to 3 weeks from initial discovery to final launch. Larger multi-service or custom web platforms take 4 to 6 weeks. We agree on a firm delivery schedule before commencing work.
              </p>
            </details>

            <details>
              <summary>Will I own the source code, design, and domain?</summary>
              <p>
                Yes, absolutely. On project sign-off and final payment, you own 100% of the design, custom code, written content, and assets. We register your domain and hosting in your own company name so you retain total control.
              </p>
            </details>

            <details>
              <summary>Can you redesign my existing website without losing current Google rankings?</summary>
              <p>
                Yes. During a redesign, we map all old URLs to the new pages using 301 redirects, preserve established meta titles, and improve page speed, ensuring your existing search rankings remain intact and improve.
              </p>
            </details>

            <details>
              <summary>Will I be able to edit text and add blog articles myself?</summary>
              <p>
                Yes. We implement clean, intuitive content management systems (such as headless CMS or simple admin interfaces) and provide a concise video walkthrough so your staff can update contact info, add articles, or post updates easily.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── 7. Audit CTA & Related Services ── */}
      <AuditCta />
      <ServiceLinks exclude={["/services/website-design"]} />
    </main>
  );
}
