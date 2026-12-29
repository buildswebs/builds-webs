import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";
import ServiceSchema from "@/components/ServiceSchema";

export const metadata: Metadata = {
  title: "AI Automation for Business in India",
  description:
    "Practical AI and workflow automation for Indian businesses: WhatsApp lead replies, CRM updates, and invoice and report automation. Free audit.",
  alternates: {
    canonical: "https://www.buildswebs.com/services/ai-automation",
  },
};

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20automate%20lead%20replies%20and%20CRM%20workflows%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

const AI_FAQS = [
  {
    question: "What kind of automations do you actually build?",
    answer:
      "We build practical day-to-day workflows: instant WhatsApp lead replies, automatic Google Sheets and CRM updates, appointment and site-visit reminders, UPI payment link triggers, and scheduled daily/weekly KPI summary reports.",
  },
  {
    question: "Do we need to replace our existing CRM or Google Sheets?",
    answer:
      "No. Our automations connect directly to the tools you already use—such as Google Sheets, WhatsApp Business API, website forms, Meta Lead Forms, and Razorpay—or to a custom CRM if you want one.",
  },
  {
    question: "How long does it take to set up an automation workflow?",
    answer:
      "A single workflow such as WhatsApp lead capture + Google Sheets/CRM sync typically takes 5 to 10 days to build, test, and deploy live.",
  },
  {
    question: "How much does business workflow automation cost?",
    answer:
      "Pricing depends on the number of tools integrated, WhatsApp API message volume, and custom logic. We quote a clear one-time setup fee with optional monthly support.",
  },
];

export default function AiAutomationPage() {
  return (
    <main className="sp">
      <ServiceSchema
        name="AI Automation for Business in India"
        serviceType="Workflow & AI Business Automation"
        description="Practical AI and workflow automation for Indian businesses including WhatsApp lead replies, automatic CRM updates, appointment reminders, and invoice and report automation."
        url="https://www.buildswebs.com/services/ai-automation"
        faqs={AI_FAQS}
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
              { label: "AI & Workflow Automation" },
            ]}
          />
          <p className="kicker">Practical Business Automation</p>
          <h1>AI &amp; Workflow Automation for Indian Businesses</h1>
          <p className="lead">
            Instead of vague buzzwords, we build concrete automations that save hours every week:
            instant WhatsApp lead replies, automatic Google Sheets and CRM updates, appointment
            and site-visit reminders, UPI fee/invoice payment links, and scheduled KPI summary
            reports.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>WhatsApp Lead Replies</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Automatic CRM &amp; Sheet Sync</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Invoice &amp; Report Automation</span>
            </span>
          </div>

          <div className="actions">
            <a
              className="btn"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get a free workflow audit</span>
              <span aria-hidden="true">→</span>
            </a>
            <a className="btn alt" href={CALL_URL}>
              Call +91 82875 93102
            </a>
          </div>
            </div>
            <div className="sp-hero-visual">
              <Image
                src="/images/services/ai-automation-workflows.svg"
                alt="Automated workflow pipeline connecting WhatsApp lead replies, CRM sync, and KPI reports"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Specific Automations We Build ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">What We Actually Automate</p>
            <h2>Real workflows engineered to stop lead leaks and manual data entry</h2>
            <p className="intro">
              Every automation we deploy connects the tools your team already uses—WhatsApp
              Business API, website forms, Meta/Google Ads lead forms, Google Sheets, custom
              CRMs, and Razorpay/UPI—so enquiries move from first message to closed sale without
              manual copy-pasting.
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
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <h3>WhatsApp Lead Replies &amp; Qualification</h3>
              <p>
                Sub-30-second automated WhatsApp replies greet new prospects, collect their name,
                city, and requirement, and answer common FAQs 24/7 before handing off to your
                sales team.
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
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                </svg>
              </div>
              <h3>Automatic CRM &amp; Google Sheets Updates</h3>
              <p>
                Every enquiry from your website, Google Ads, Meta Lead Forms, or WhatsApp is
                automatically logged into your CRM or Google Sheets with source attribution and
                timestamps.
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
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3>Appointment &amp; Site-Visit Reminders</h3>
              <p>
                Automated booking confirmations and WhatsApp reminder alerts for clinic doctor
                consultations, coaching demo classes, and real estate site visits.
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
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3>UPI Payment Links &amp; Invoice Follow-Ups</h3>
              <p>
                Trigger automated Razorpay or UPI payment links for coaching batch fees, clinic
                bookings, or pending invoices, with polite scheduled reminders until paid.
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
              <h3>Automated Daily &amp; Weekly KPI Reports</h3>
              <p>
                Scheduled summary reports compiling new enquiries, ad spend, missed calls, and
                conversion status delivered straight to your admin dashboard, WhatsApp, or email.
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
                  <polyline points="16 3 21 3 21 8" />
                  <line x1="4" y1="20" x2="21" y2="3" />
                  <polyline points="21 16 21 21 16 21" />
                  <line x1="15" y1="15" x2="21" y2="21" />
                  <line x1="4" y1="4" x2="9" y2="9" />
                </svg>
              </div>
              <h3>Round-Robin Lead Routing to Sales Staff</h3>
              <p>
                Assign incoming enquiries automatically across branch managers or sales reps with
                instant staff alerts so high-intent leads are never left waiting.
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
            <h2>Our 4-step automation rollout</h2>
          </div>
          <div className="steps">
            <div className="step">
              <span className="step-num">01</span>
              <h3 className="step-title">Audit</h3>
              <p className="step-desc">
                We map where leads drop off or where your staff manually copy data between WhatsApp,
                sheets, and billing tools.
              </p>
            </div>
            <div className="step">
              <span className="step-num">02</span>
              <h3 className="step-title">Plan</h3>
              <p className="step-desc">
                You get a clear workflow diagram showing triggers, message templates, and CRM/sheet
                fields before we build.
              </p>
            </div>
            <div className="step">
              <span className="step-num">03</span>
              <h3 className="step-title">Build</h3>
              <p className="step-desc">
                We wire up the WhatsApp API, webhooks, CRM sync, and automated reports with
                end-to-end error handling.
              </p>
            </div>
            <div className="step">
              <span className="step-num">04</span>
              <h3 className="step-title">Review</h3>
              <p className="step-desc">
                We monitor delivery logs and response times with your team and refine follow-up
                messages based on real replies.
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
            <h2>One-time setup based on connected workflows</h2>
            <p className="intro">
              Pricing depends on how many systems are connected (WhatsApp Business API, CRM,
              Google Sheets, Razorpay) and whether custom middleware or reporting dashboards are
              required.
            </p>
          </div>
          <div className="list">
            <div className="item">
              <h3>Single Workflow Setup</h3>
              <p>
                Connect your website &amp; ad forms to instant WhatsApp replies and Google Sheets /
                CRM logging for one fixed setup fee.
              </p>
            </div>
            <div className="item">
              <h3>Multi-Step Lead &amp; Billing Automation</h3>
              <p>
                Includes qualification flows, round-robin staff assignment, UPI payment links, and
                scheduled daily/weekly KPI reports.
              </p>
            </div>
            <div className="item">
              <h3>Direct API Costs</h3>
              <p>
                Official Meta WhatsApp conversation charges are billed directly to your business
                account at Meta&apos;s standard rates with zero markup.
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
            <h2>Common questions about workflow &amp; AI automation</h2>
          </div>
          <div style={{ maxWidth: "860px" }}>
            {AI_FAQS.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceLinks exclude={["/services/ai-automation"]} />
      <AuditCta
        heading="Want to automate repetitive lead and CRM work?"
        body="Tell us where your team spends time copying data or chasing leads manually. We will map out a clean, reliable automation pipeline for your business."
      />
    </main>
  );
}
