import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";

export const metadata: Metadata = {
  title: "WhatsApp Automation & Lead Capture India | BuildsWebs",
  description:
    "Automate WhatsApp lead capture, instant replies, appointment booking, and CRM follow-ups for your business in India. Never lose a customer enquiry again.",
  alternates: {
    canonical: "https://www.buildswebs.com/services/whatsapp-automation",
  },
};

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20WhatsApp%20automation%20for%20my%20business.";
const CALL_URL = "tel:+918287593102";

export default function WhatsappPage() {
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
              { label: "WhatsApp Automation" },
            ]}
          />
          <p className="kicker">Instant Conversational Funnels</p>
          <h1>WhatsApp Marketing &amp; Automation Built to Capture &amp; Close Leads Instantly</h1>
          <p className="lead">
            Over 80% of Indian consumers prefer to message on WhatsApp rather than filling out
            traditional contact forms or waiting on hold. We engineer intelligent WhatsApp Business
            systems, instant auto-responders, lead qualification flows, and automated CRM routing so
            no enquiry ever goes unanswered.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Sub-30-Second Response Times</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Zero Lead Leakage</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Official Meta Cloud API Compatible</span>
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
                src="/images/services/whatsapp-business-automation.svg"
                alt="WhatsApp Business automation interface showing instant replies and CRM sync"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Why WhatsApp Automation Matters ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Speed to Lead</p>
            <h2>Leads replied to within 5 minutes are 21 times more likely to convert</h2>
            <p className="intro">
              When a prospect clicks your ad or visits your site, they are interested right now. If they submit a contact form and wait 4 hours for an email, they have already contacted two other providers. By engaging them instantly on WhatsApp, you lock in the conversation while their buying intent is at its peak.
            </p>
          </div>

          <div className="list">
            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <h3>98% Message Open Rate</h3>
              <p>
                WhatsApp messages boast an industry-leading 98% open rate and 45%+ reply rate, far outperforming email newsletters and cold SMS.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3>24/7 Automated Availability</h3>
              <p>
                Capture late-night inquiries and weekend shoppers automatically. Your bot greets them, collects their needs, and alerts your staff.
              </p>
            </div>

            <div className="item">
              <div className="item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                </svg>
              </div>
              <h3>Automatic Sheet &amp; CRM Sync</h3>
              <p>
                Every incoming lead&apos;s name, phone number, and requested service can be automatically pushed to Google Sheets or your custom CRM.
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
            <h2>What is included in our WhatsApp automation engineering</h2>
            <p className="intro">
              Everything required to turn WhatsApp from a messy chat app into an organized sales machine.
            </p>
          </div>

          <div className="list">
            {[
              {
                title: "WhatsApp Business Profile & Catalog Architecture",
                desc: "We verify your company details, business category, location, working hours, and upload a polished digital product/service catalog.",
              },
              {
                title: "Instant Smart Auto-Responders & Away Messages",
                desc: "Immediate greetings that acknowledge customer inquiries within 10 seconds, even outside standard business hours.",
              },
              {
                title: "Interactive Lead Qualification Bot Flows",
                desc: "Automated guided questions (service needed, budget, preferred appointment time) that qualify leads before human handoff.",
              },
              {
                title: "Website & Google Ad Click-to-WhatsApp CTAs",
                desc: "Frictionless buttons on your site and ads that launch WhatsApp directly with customized, pre-filled enquiry text.",
              },
              {
                title: "Automated Google Sheets & CRM Routing",
                desc: "We integrate webhook automations so your customer data flows seamlessly into Google Sheets or your internal CRM without manual data entry.",
              },
              {
                title: "Follow-Up Workflows & Booking Reminders",
                desc: "Automated reminder notifications for pending appointments, payment links, and quote follow-ups within WhatsApp guidelines.",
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
            <p className="kicker">Implementation Framework</p>
            <h2>How we deploy your WhatsApp sales engine</h2>
            <p className="intro">
              A structured implementation process designed to protect your phone number reputation and maximize response speed.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3 className="step-title">Workflow Mapping</h3>
              <p className="step-desc">
                We review how customers currently enquire and design conversational decision trees for quick qualification.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">02</div>
              <h3 className="step-title">Bot &amp; Catalog Build</h3>
              <p className="step-desc">
                We write helpful, natural conversational copies, configure quick replies, and build the service catalog.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">03</div>
              <h3 className="step-title">Integration &amp; Webhooks</h3>
              <p className="step-desc">
                We connect click-to-chat triggers across your site, Google Ads, and link your backend Google Sheet or CRM.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">04</div>
              <h3 className="step-title">Testing &amp; Team Training</h3>
              <p className="step-desc">
                We simulate real customer chats, verify data flows, and train your team on how to take over hot leads seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Who This Is For ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">High-Impact Industries</p>
            <h2>Who gets the greatest ROI from WhatsApp automation</h2>
            <p className="intro">
              Any business where customers ask frequent repetitive questions before making a buying decision.
            </p>
          </div>

          <ul className="tags">
            <li>Clinics &amp; Diagnostic Labs (Appointment Booking)</li>
            <li>Coaching &amp; Test Prep Institutes (Course Details &amp; Fees)</li>
            <li>Real Estate Builders (Brochures &amp; Site Visits)</li>
            <li>Home Maintenance &amp; Repair Services (Quick Quotes)</li>
            <li>Chartered Accountants &amp; Legal Consultations</li>
            <li>Automobile Dealerships &amp; Test Drive Requests</li>
          </ul>
        </div>
      </section>

      {/* ── 6. FAQ Accordion ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Frequently Asked Questions</p>
            <h2>Common questions about WhatsApp automation</h2>
            <p className="intro">
              Straight answers on the differences between the free app, official APIs, and Meta rules.
            </p>
          </div>

          <div style={{ maxWidth: "860px" }}>
            <details>
              <summary>Do I need the paid WhatsApp Business API, or is the free app enough?</summary>
              <p>
                For many local businesses handling under 20 to 30 enquiries daily, the free WhatsApp Business app with well-configured catalogs, quick replies, and automated greeting messages is completely adequate. For high-volume lead generators needing multi-agent access, automated database sync, and broadcast campaigns, we configure the official Meta WhatsApp Cloud API.
              </p>
            </details>

            <details>
              <summary>Will our WhatsApp account get banned for sending automated messages?</summary>
              <p>
                No, because we strictly follow Meta&apos;s opt-in and anti-spam policies. We configure your system to reply only when a user initiates contact or explicitly requests information, avoiding unsolicited spam broadcasts that trigger user blocks.
              </p>
            </details>

            <details>
              <summary>Can multiple staff members respond to chats from the same business number?</summary>
              <p>
                Yes. With the standard WhatsApp Business app, you can link up to 4 companion devices (laptops/phones). With the WhatsApp Cloud API, an unlimited number of agents can chat with customers from one single verified company number through an unified inbox.
              </p>
            </details>

            <details>
              <summary>Can WhatsApp automation connect directly to our website contact forms?</summary>
              <p>
                Yes. When a user submits an inquiry form on your website, our system can instantly dispatch an automated WhatsApp confirmation to the customer while sending an alert message directly to your sales manager&apos;s phone.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── 7. Audit CTA & Related Services ── */}
      <AuditCta />
      <ServiceLinks exclude={["/services/whatsapp-automation"]} />
    </main>
  );
}
