import type { Metadata } from "next";
import Image from "next/image";
import AuditCta from "@/components/AuditCta";
import Breadcrumb from "@/components/Breadcrumb";
import ServiceLinks from "@/components/ServiceLinks";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Custom Software & CRM Development India",
  description:
    "Custom software, admin dashboards, and CRM development for Indian businesses. Replace messy spreadsheets with tailored web systems. Free audit.",
  alternates: { canonical: "https://www.buildswebs.com/services/custom-software" },
  openGraph: {
    title: "Custom Software & CRM Development India",
    description:
      "Custom software, admin dashboards, and CRM development for Indian businesses. Replace messy spreadsheets with tailored web systems. Free audit.",
    url: "https://www.buildswebs.com/services/custom-software",
    type: "website",
  },
};

const SOFTWARE_SOLUTIONS = [
  {
    originalName: "Custom Web Development",
    tag: "Web Platforms",
    name: "Full-Stack Web App Engineering",
    desc: "Bespoke, high-performance web applications architected for intricate business logic, seamless user journeys, and enterprise reliability.",
    tech: ["Next.js", "TypeScript", "Node.js", "Tailored Architecture"],
  },
  {
    originalName: "Backend Integration",
    tag: "Core Infrastructure",
    name: "Microservices & Core Backend Architecture",
    desc: "Robust, distributed server architectures and high-throughput databases designed to sync legacy data, prevent bottlenecks, and scale smoothly.",
    tech: ["Node.js", "Python", "PostgreSQL", "Redis Sync"],
  },
  {
    originalName: "Cloud Applications",
    tag: "Scalable Cloud",
    name: "Cloud-Native SaaS Platforms",
    desc: "Multi-tenant, resilient cloud-first applications engineered with elastic infrastructure for maximum uptime, security, and global accessibility.",
    tech: ["AWS", "Docker", "Serverless", "Multi-Tenant"],
  },
  {
    originalName: "Secure App Solutions",
    tag: "Security & Compliance",
    name: "Enterprise-Grade App Security & Auth Systems",
    desc: "Zero-trust security layers featuring role-based access control (RBAC), multi-factor authentication (MFA), end-to-end encryption, and OWASP compliance.",
    tech: ["OAuth 2.0 / JWT", "RBAC", "E2E Encryption", "OWASP"],
  },
  {
    originalName: "Admin Panel Development",
    tag: "Operations Hub",
    name: "Internal Tools & Operations Portals",
    desc: "Custom back-office control centers and staff portals that replace chaotic spreadsheets, streamline approvals, and centralize company data.",
    tech: ["Role Permissions", "Real-Time Tables", "Audit Logs", "CRM Sync"],
  },
  {
    originalName: "Progressive Web Apps",
    tag: "Mobile-First",
    name: "Cross-Platform Hybrid Web Apps (PWAs)",
    desc: "Native-app performance delivered directly inside the mobile browser. Includes offline-first caching, push notifications, and instant home-screen installation.",
    tech: ["PWAs", "Service Workers", "Offline Mode", "Push Alerts"],
  },
  {
    originalName: "API Development",
    tag: "Integrations & APIs",
    name: "Headless REST & GraphQL API Infrastructure",
    desc: "High-speed, documented API gateways and webhooks connecting your software seamlessly with payment processors, CRMs, WhatsApp Business, and ERPs.",
    tech: ["REST & GraphQL", "Webhooks", "Razorpay / Stripe", "WhatsApp API"],
  },
  {
    originalName: "Data Analytics Tools",
    tag: "Intelligence",
    name: "Business Intelligence & Real-Time Analytics Hubs",
    desc: "Interactive executive KPI dashboards and automated analytics engines that turn fragmented business numbers into actionable, real-time growth decisions.",
    tech: ["Live Dashboards", "KPI Visualizers", "Automated Reports", "Data Pipelines"],
  },
  {
    originalName: "Automation Systems",
    tag: "Automation & AI",
    name: "Intelligent Workflow & AI Business Automation",
    desc: "Autonomous trigger-based pipelines and intelligent bots that eliminate repetitive manual data entry, qualify inbound leads, and sync systems 24/7.",
    tech: ["WhatsApp Bots", "Trigger Automations", "Lead Routing", "Custom Middleware"],
  },
];

const INDUSTRIES_SERVED = [
  {
    sector: "Healthcare & Multi-Speciality Clinics",
    challenge: "Scattered patient files, delayed doctor scheduling, and manual WhatsApp follow-ups.",
    solution: "HIPAA-conscious appointment booking portals, automated test result alerts, and doctor consult management.",
    useCases: "Patient Portals · Doctor Booking Systems · Lab Report Distribution",
  },
  {
    sector: "Retail, D2C & Regional Distribution",
    challenge: "Managing offline inventory across multiple warehouses while selling online with razor-thin margins.",
    solution: "Bespoke inventory sync middleware, B2B wholesale reorder portals, and custom ERP integration.",
    useCases: "Wholesale Ordering Portals · Real-Time Stock Sync · Multi-Warehouse Hub",
  },
  {
    sector: "Education & Coaching Academies",
    challenge: "Tracking student admission pipelines, attendance, and fee collection across branches.",
    solution: "Custom student lifecycle portals, automated fee payment links via UPI, and WhatsApp batch notifications.",
    useCases: "Student Portals · Automated Fee Collections · Batch Scheduling Tools",
  },
  {
    sector: "Real Estate & Home Infrastructure",
    challenge: "Handling confidential high-value customer inquiries without broker lead leaks.",
    solution: "Internal CRM pipelines with automated round-robin sales assignment, site visit schedulers, and unit booking managers.",
    useCases: "Lead Isolation CRMs · Site Visit Schedulers · Inventory Tracking",
  },
];

const ARCHITECTURE_PILLARS = [
  {
    num: "Pillar 01",
    title: "Domain-Driven Database Modeling",
    desc: "We architect relational and NoSQL data schemas (PostgreSQL, Redis) that prevent future refactoring bottlenecks and scale past millions of records.",
  },
  {
    num: "Pillar 02",
    title: "Type-Safe Full-Stack Codebases",
    desc: "Strict TypeScript across both front-end and back-end eliminates runtime crashes, reduces regression bugs, and accelerates feature velocity.",
  },
  {
    num: "Pillar 03",
    title: "Zero-Trust Security & OWASP Rigor",
    desc: "State-of-the-art authentication (OAuth 2.0, JWT, MFA), granular RBAC permissions, and encrypted environment storage built into the core.",
  },
  {
    num: "Pillar 04",
    title: "Complete Intellectual Property Ownership",
    desc: "You own 100% of the repository, documentation, database schemas, and infrastructure credentials. Zero vendor lock-in.",
  },
];

export default function CustomSoftwarePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://www.buildswebs.com/services/custom-software#service",
        name: "Custom Software Engineering Services",
        serviceType: "Software Engineering & Web Application Development",
        provider: {
          "@type": "Organization",
          name: "BuildsWebs",
          url: "https://www.buildswebs.com/",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        description:
          "Enterprise custom software engineering services in India: full-stack web application development, microservices backend architecture, cloud-native SaaS, internal tools, and automation.",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Custom Software Solutions",
          itemListElement: SOFTWARE_SOLUTIONS.map((s, idx) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.desc,
            },
            position: idx + 1,
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much do custom software engineering services cost in India?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pricing for custom software depends on architecture, integrations, and feature scope. At BuildsWebs, we provide transparent milestone pricing with an initial roadmap consultation, and we can deliver a focused first version (MVP) before expanding.",
            },
          },
          {
            "@type": "Question",
            name: "Who owns the code and intellectual property for custom software?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You retain 100% intellectual property (IP) and full source code ownership upon project completion. There are zero licensing fees or vendor lock-in.",
            },
          },
          {
            "@type": "Question",
            name: "Can you modernize or re-engineer existing legacy software?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We perform architectural audits on existing legacy platforms to identify database bottlenecks, security holes, and outdated dependencies, providing a step-by-step migration plan to modern full-stack architectures like Next.js and Node.js.",
            },
          },
          {
            "@type": "Question",
            name: "What technologies and stacks do your software engineers use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our engineers build with modern, high-performance tech stacks including Next.js, React, TypeScript, Node.js, Python, PostgreSQL, Redis, Docker, and AWS cloud services.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Page Hero ── */}
      <div className="sp-hero">
        <div className="wrap">
          <div className="sp-hero-split">
            <div>
              <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Custom Software" },
            ]}
          />
          <p className="kicker">Bespoke Engineering &amp; SaaS Systems</p>
          <h1>Custom Software Development &amp; Enterprise Web Application Engineering</h1>
          <p className="lead">
            When off-the-shelf software and generic SaaS tools cannot keep up with your
            unique workflows, we engineer bespoke web software: full-stack applications,
            cloud-native SaaS platforms, back-office operational portals, and high-throughput
            APIs designed for high concurrency and long-term scale.
          </p>

          <div className="hero-pills">
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>100% Source Code &amp; IP Ownership</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Zero Monthly Seat Licensing Fees</span>
            </span>
            <span className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Cloud-Native High-Throughput Architecture</span>
            </span>
          </div>

          <div className="actions">
            <a
              className="btn"
              href="https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20audit%20and%20consultation%20for%20my%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get a free audit</span>
              <span aria-hidden="true">→</span>
            </a>
            <a className="btn alt" href="tel:+918287593102">
              Call +91 82875 93102
            </a>
          </div>
            </div>
            <div className="sp-hero-visual">
              <Image
                src="/images/services/custom-crm-software.svg"
                alt="Custom CRM and business management dashboard interface"
                width={800}
                height={600}
                priority
                sizes="(max-width: 1023px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 9 Applications We Engineer ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Bespoke Software Systems</p>
            <h2>Custom software engineering solutions we build</h2>
            <p className="intro">
              From modern cloud SaaS products to mission-critical internal portals,
              here are the specialized software solutions we design, build, and scale
              for businesses in India:
            </p>
          </div>

          <div className={styles.appsGrid}>
            {SOFTWARE_SOLUTIONS.map((app) => (
              <div className={styles.appCard} key={app.name}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardTag}>{app.tag}</span>
                  <h3 className={styles.cardTitle}>{app.name}</h3>
                </div>
                <p className={styles.cardDesc}>{app.desc}</p>
                <div className={styles.cardFooter}>
                  {app.tech.map((t) => (
                    <span className={styles.techPill} key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Architecture Pillars ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">System Architecture</p>
            <h2>Our core software engineering principles</h2>
            <p className="intro">
              We don&apos;t just write code; we design resilient systems engineered for
              long-term stability, speed, security, and clear business ownership.
            </p>
          </div>

          <div className={styles.pillarsGrid}>
            {ARCHITECTURE_PILLARS.map((p) => (
              <div className={styles.pillarCard} key={p.num}>
                <div className={styles.pillarNum}>{p.num}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries & Business Workflows ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">High-Value Automations</p>
            <h2>Industry workflows &amp; operational systems we build for</h2>
            <p className="intro">
              Custom software pays for itself when it automates your most complex,
              time-consuming operational bottlenecks and replaces messy spreadsheets.
            </p>
          </div>

          <div className={styles.industryGrid}>
            {INDUSTRIES_SERVED.map((item) => (
              <div className={styles.industryCard} key={item.sector}>
                <h3>{item.sector}</h3>
                <p><strong>The Bottleneck:</strong> {item.challenge}</p>
                <p><strong>The Solution:</strong> {item.solution}</p>
                <div className={styles.industryUseCases}>
                  {item.useCases}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Engineering Approach ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Core Deliverables</p>
            <h2>What is included in every engineering engagement</h2>
            <p className="intro">
              Complete end-to-end software delivery from initial database architecture to deployment and monitoring.
            </p>
          </div>
          <div className="list">
            {[
              {
                title: "Requirements Architecture & Scope Mapping",
                desc: "We document database schemas, user roles, business logic edge cases, and sprint milestones before writing a line of code.",
              },
              {
                title: "Scalable Full-Stack Web Development",
                desc: "Clean, maintainable codebases built with modern stacks (Next.js, Node.js, TypeScript, PostgreSQL) designed for high concurrency.",
              },
              {
                title: "API Gateways & Payment Integrations",
                desc: "Flawless connections to payment systems (Razorpay, Stripe, UPI), WhatsApp Cloud API, CRMs, and accounting software.",
              },
              {
                title: "Cloud Deployment & Hardened Security",
                desc: "Automated CI/CD pipelines, SSL encryption, daily automated backups, and scalable cloud hosting configurations on AWS or Vercel.",
              },
              {
                title: "Ongoing Maintenance & Feature Roadmap",
                desc: "Post-launch monitoring, performance tuning, and continuous enhancements as your business processes expand.",
              },
            ].map((i) => (
              <div className="item" key={i.title}>
                <h3>{i.title}</h3>
                <p>{i.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How Pricing Works ── */}
      <section className="sp-section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">How Pricing Works</p>
            <h2>Milestone-based pricing aligned to business scope</h2>
            <p className="intro">
              Custom software and CRM pricing depends on user roles, database complexity, and third-party APIs (WhatsApp, Razorpay, GST invoicing, or ERP sync). We start with a written scope before writing code.
            </p>
          </div>
          <div className="list">
            <div className="item">
              <h3>1. Focused MVP / Internal Tool</h3>
              <p>
                A lean first version covering your core workflow (lead CRM, booking portal, or staff dashboard) so your team can start using it within weeks.
              </p>
            </div>
            <div className="item">
              <h3>2. Full Multi-Role Web System</h3>
              <p>
                Expanded portals with role-based permissions, automated WhatsApp/payment triggers, reporting hubs, and multi-branch support.
              </p>
            </div>
            <div className="item">
              <h3>3. Zero Vendor Lock-In</h3>
              <p>
                Fixed milestone billing with 100% source code and IP ownership—no recurring per-seat SaaS license fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Frequently Asked Questions</p>
            <h2>Frequently asked questions about custom software</h2>
            <p className="intro">
              Clear answers regarding pricing models, tech stacks, source code ownership, and enterprise data security.
            </p>
          </div>

          <div style={{ maxWidth: "860px" }}>
            <details>
              <summary>How much do custom software engineering services cost in India?</summary>
              <p>
                Pricing for custom software depends on architecture, integrations, and feature scope. At BuildsWebs, we provide transparent milestone pricing with an initial roadmap consultation, and we can deliver a focused first version (MVP) before expanding.
              </p>
            </details>
            <details>
              <summary>Who owns the intellectual property and code?</summary>
              <p>
                You retain 100% intellectual property (IP) and full source code ownership upon project completion. There are zero licensing fees or vendor lock-in.
              </p>
            </details>
            <details>
              <summary>Can you modernize or rebuild software we already have?</summary>
              <p>
                Yes. We perform architectural audits on existing legacy platforms to identify database bottlenecks, security holes, and outdated dependencies, providing a step-by-step migration plan to modern full-stack architectures.
              </p>
            </details>
            <details>
              <summary>How do you handle data security and backups?</summary>
              <p>
                We implement role-based access control (RBAC), database encryption at rest and in transit, automated daily backups, and strict security headers adhering to industry standard OWASP practices.
              </p>
            </details>
            <details>
              <summary>What technologies and stacks do your software engineers use?</summary>
              <p>
                Our engineers build with modern, high-performance tech stacks including Next.js, React, TypeScript, Node.js, Python, PostgreSQL, Redis, Docker, and AWS cloud services.
              </p>
            </details>
          </div>
        </div>
      </section>

      <AuditCta />
      <ServiceLinks exclude={["/services/custom-software"]} />
    </main>
  );
}
