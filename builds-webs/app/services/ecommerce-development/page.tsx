import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";

export const metadata: Metadata = {
  title: "E-commerce Website Development India | UPI, Razorpay & GST Stores",
  description:
    "High-performance e-commerce development tailored for Indian customers. Seamless UPI and Razorpay integration, automated GST invoices, courier sync, and fast mobile checkouts.",
  alternates: {
    canonical: "https://www.buildswebs.com/services/ecommerce-development",
  },
};

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20discuss%20an%20e-commerce%20website%20project%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

export default function EcommercePage() {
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
              { label: "E-Commerce Development" },
            ]}
          />
          <p className="kicker">Frictionless Indian Commerce</p>
          <h1>E-Commerce Development Built for Indian Online Brands &amp; Retailers</h1>
          <p className="lead">
            Selling online in India requires seamless UPI integration, automated GST-ready
            invoicing, reliable courier sync, and lightning-fast mobile checkouts. We engineer
            secure, high-converting digital storefronts designed to maximize order value,
            eliminate checkout drops, and scale your sales nationwide.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Native UPI &amp; Razorpay Checkout</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Automated GST Invoicing</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Real-Time Courier Sync (Shiprocket)</span>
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
                src="/images/services/ecommerce-website-development.svg"
                alt="E-commerce storefront interface with product cards and UPI checkout"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Why Specialized Indian E-Commerce Engineering Matters ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Conversion Optimization</p>
            <h2>Over 70% of online shopping in India happens via mobile UPI</h2>
            <p className="intro">
              Generic global website templates struggle in the Indian market. They lack single-tap UPI app intents (Google Pay, PhonePe, Paytm), fail to handle PIN-code serviceability checks, and struggle with Cash on Delivery (COD) verification. We engineer stores specifically calibrated for Indian consumer expectations.
            </p>
          </div>

          <div className="list">
            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <h3>1-Click UPI &amp; Cards</h3>
              <p>
                Direct app-switch intents for Google Pay, PhonePe, and Paytm, alongside net banking, debit cards, and credit cards with instant settlement.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <h3>Automated GST Invoices</h3>
              <p>
                Every order automatically generates a GST-compliant tax invoice showing B2B GSTIN numbers, state tax splits (CGST/SGST/IGST), and HSN codes.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <h3>Courier API &amp; PIN Verification</h3>
              <p>
                Automated shipping label generation and live tracking updates via Shiprocket, Delhivery, or BlueDart straight to customer WhatsApp.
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
            <h2>What is included in our e-commerce engineering</h2>
            <p className="intro">
              A comprehensive online store package designed for fast transactions, easy inventory management, and search visibility.
            </p>
          </div>

          <div className="list">
            {[
              {
                title: "Custom Storefront Design & Product Catalogs",
                desc: "High-speed product grids, variant selectors (size, color, weight), rich image galleries, and smart customer search filters.",
              },
              {
                title: "Indian Payment Gateway Integration",
                desc: "Full integration with Razorpay, Cashfree, or PhonePe, supporting UPI, credit cards, debit cards, EMIs, and optional COD safeguards.",
              },
              {
                title: "Automated GST Tax Rules & Shipping Logic",
                desc: "State-wise tax calculation (IGST vs CGST+SGST), free shipping thresholds, and pincode serviceability checks.",
              },
              {
                title: "Centralized Order & Inventory Dashboard",
                desc: "A clean back-office interface where you can track new orders, update shipping statuses, manage stock counts, and print invoices.",
              },
              {
                title: "Abandoned Cart Recovery Workflows",
                desc: "Automated WhatsApp and email reminders to bring shoppers back who left items in their cart, recovering 15-25% of lost sales.",
              },
              {
                title: "E-Commerce SEO & Product Schema Markup",
                desc: "Structured data (Product, Price, Availability) that displays price and star ratings directly in Google organic search results.",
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
            <p className="kicker">Store Build Process</p>
            <h2>How we launch your digital store</h2>
            <p className="intro">
              From product catalog architecture to payment settlement and logistics integration.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3 className="step-title">Catalog Architecture</h3>
              <p className="step-desc">
                We organize your product categories, SKU structures, pricing, and high-resolution photo assets.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">02</div>
              <h3 className="step-title">Storefront UX &amp; Design</h3>
              <p className="step-desc">
                We craft intuitive product pages and a streamlined single-page checkout optimized for mobile shoppers.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">03</div>
              <h3 className="step-title">Gateway &amp; Courier Sync</h3>
              <p className="step-desc">
                We connect your Razorpay merchant account, configure live UPI webhooks, and integrate courier APIs.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">04</div>
              <h3 className="step-title">Live Transactions &amp; Training</h3>
              <p className="step-desc">
                We run live test transactions, verify automated invoice generation, and train your staff on order dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Who This Is For ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Built For Growth</p>
            <h2>Who our e-commerce platform engineering is built for</h2>
            <p className="intro">
              Whether you are an established physical retail showroom launching online or a direct-to-consumer digital brand.
            </p>
          </div>

          <ul className="tags">
            <li>Fashion, Apparel &amp; Ethnic Wear Brands</li>
            <li>Ayurveda, Organic Wellness &amp; Cosmetic Brands</li>
            <li>Home Decor, Handcrafts &amp; Furniture Makers</li>
            <li>Speciality Food, Spices &amp; Tea Sellers</li>
            <li>Electronics, Industrial Parts &amp; Hardware Stores</li>
            <li>Wholesalers Adding Direct-to-Consumer Channels</li>
          </ul>
        </div>
      </section>

      {/* ── 6. FAQ Accordion ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Frequently Asked Questions</p>
            <h2>Common questions about e-commerce development</h2>
            <p className="intro">
              Practical answers regarding platforms, payment fees, and logistics.
            </p>
          </div>

          <div style={{ maxWidth: "860px" }}>
            <details>
              <summary>Do you build custom stores or use platforms like Shopify or WooCommerce?</summary>
              <p>
                We build what is best for your operational scale. For businesses wanting fast setup and simple app ecosystems, we develop custom Shopify or WooCommerce stores. For high-volume brands needing sub-second performance, bespoke checkout rules, and zero monthly SaaS seat fees, we build headless Next.js e-commerce architectures. We explain the exact pros and cons before you spend a rupee.
              </p>
            </details>

            <details>
              <summary>How do payment settlements work for online orders?</summary>
              <p>
                When a customer pays via UPI, card, or net banking, the funds go directly into your own verified merchant account (e.g. Razorpay, Cashfree) and settle into your bank account typically within T+1 or T+2 business days. BuildsWebs takes 0% commission on your sales.
              </p>
            </details>

            <details>
              <summary>Can we import existing products from an Excel sheet or another website?</summary>
              <p>
                Yes. We handle bulk product data migration, including product titles, descriptions, SKU numbers, variant combinations, inventory levels, and image URLs from your existing spreadsheets or older website platforms.
              </p>
            </details>

            <details>
              <summary>How do you help manage Cash on Delivery (COD) risk?</summary>
              <p>
                High COD return-to-origin (RTO) rates are a major challenge in India. We can configure automated OTP verification for COD orders, set maximum COD transaction limits, or offer small UPI instant discounts that encourage upfront payments.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── 7. Audit CTA & Related Services ── */}
      <AuditCta />
      <ServiceLinks exclude={["/services/ecommerce-development"]} />
    </main>
  );
}
