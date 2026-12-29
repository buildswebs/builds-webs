import type { Metadata } from "next";
import Link from "next/link";
import GrowbizPageTitle from "@/components/GrowbizPageTitle";
import AuditCta from "@/components/AuditCta";

export const metadata: Metadata = {
  title: "About Us | Digital Growth & Local SEO Agency in India",
  description:
    "Learn about BuildsWebs — a performance-driven digital growth agency in Greater Noida. We help local businesses, clinics, and shops rank first on Google across India.",
  alternates: { canonical: "https://www.buildswebs.com/about" },
  openGraph: {
    title: "About BuildsWebs | Local SEO & Digital Growth Agency",
    description:
      "We help local businesses across India dominate search results, get verified enquiries, and grow sustainably.",
    url: "https://www.buildswebs.com/about",
    type: "website",
  },
};

const aboutSections = [
  {
    href: "/about/who-we-are",
    title: "Who We Are",
    icon: "flaticon-team",
    desc: "Our founding story, agency values, and why we focus on local business growth.",
  },
  {
    href: "/about/mission",
    title: "Our Mission",
    icon: "flaticon-idea",
    desc: "Making high-ROI digital marketing accessible, honest, and transparent for every Indian MSME.",
  },
  {
    href: "/about/vision",
    title: "Our Vision",
    icon: "flaticon-analytics",
    desc: "To be India's most trusted partner for local search dominance and enquiry generation.",
  },
  {
    href: "/about/team",
    title: "Our Team",
    icon: "flaticon-creative-team",
    desc: "The people who build and run your growth.",
  },
  {
    href: "/about/articles",
    title: "Articles & Insights",
    icon: "flaticon-consultation",
    desc: "Actionable guides on local SEO, Google Ads, and website conversion for Indian businesses.",
  },
];

const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20working%20with%20BuildsWebs.";

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About BuildsWebs",
            url: "https://www.buildswebs.com/about",
            description:
              "BuildsWebs is a digital growth agency based in Greater Noida, Uttar Pradesh, helping local businesses across India get found on Google.",
            publisher: {
              "@type": "Organization",
              name: "BuildsWebs",
              url: "https://www.buildswebs.com",
              logo: "https://www.buildswebs.com/logo.png",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Greater Noida",
                addressRegion: "Uttar Pradesh",
                addressCountry: "IN",
              },
            },
          }),
        }}
      />

      <GrowbizPageTitle
        title="About Us"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      {/* Exact Growbiz about.html top intro + details box */}
      <section className="about-details pt-120 pb-90">
        <div className="container">
          <div className="row align-items-center mb-40">
            <div className="col-lg-6">
              <div className="section-title mb-30">
                <div className="border-left">
                  <p>About BuildsWebs</p>
                </div>
                <h2>We Build Growth Systems That Bring Real Enquiries</h2>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-details-right mb-30">
                <p>
                  We are a performance-first digital growth agency based in Greater
                  Noida, Uttar Pradesh. We build fast websites, optimize Google
                  Business Profiles, and run laser-targeted search campaigns for
                  ambitious businesses across India.
                </p>
                <div className="mt-25 d-flex flex-wrap gap-3">
                  <a
                    className="grb-btn"
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Talk on WhatsApp
                    <i className="fas fa-arrow-right" />
                  </a>
                  <Link className="grb-border-btn st-1" href="/services">
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div
            className="about-details-box mt-30"
            style={{
              backgroundImage: "url('/growbiz/img/about/about.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="row justify-content-end">
              <div className="col-xl-6 col-md-10">
                <div className="about-details-box-content">
                  <h5>Why businesses across India trust BuildsWebs</h5>
                  <p>
                    We measure our worth by the enquiries, customer calls, and
                    footfall we generate for your business — not vanity metrics
                    like impressions or clicks that don&apos;t convert.
                  </p>
                  <ul className="about-points st-ab">
                    <li>
                      <div className="points-heading">
                        <div className="p-icon">
                          <i className="flaticon-team" />
                        </div>
                        <h5>Greater Noida Based, Pan-India Reach</h5>
                      </div>
                      <p>
                        Serving competitive urban markets and growing regional hubs
                        across Uttar Pradesh, Delhi NCR, and India.
                      </p>
                    </li>
                    <li>
                      <div className="points-heading">
                        <div className="p-icon">
                          <i className="flaticon-creative-team" />
                        </div>
                        <h5>100% Ownership &amp; Transparency</h5>
                      </div>
                      <p>
                        No lock-in traps or hostage domains. You own your GBP, ad
                        accounts, website code, and creative assets.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Counter Board matching Growbiz about.html */}
      <div
        className="counter-board-area"
        style={{ backgroundImage: "url('/growbiz/img/bg/counter-board-bg.jpg')" }}
      >
        <div className="container">
          <div className="row counter-board-content">
            <div className="col-lg-3 col-sm-6">
              <div className="counter-board-single mb-40">
                <i className="flaticon-layers" />
                <div className="counter-board-number">10+</div>
                <p>Core Services</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="counter-board-single mb-40">
                <i className="flaticon-add-group" />
                <div className="counter-board-number">4</div>
                <p>Step Growth Process</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="counter-board-single mb-40">
                <i className="flaticon-businessman" />
                <div className="counter-board-number">24h</div>
                <p>Written Audit Delivery</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="counter-board-single mb-40">
                <i className="flaticon-trophy-1" />
                <div className="counter-board-number">100%</div>
                <p>Client Ownership</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explore Our Agency cards */}
      <section className="service-box-area grey-bg pt-120 pb-80">
        <div className="container">
          <div className="row justify-content-center mb-55">
            <div className="col-lg-8 text-center">
              <div className="section-title">
                <div className="border-c-bottom">
                  <p>Explore Our Agency</p>
                </div>
                <h2>Get to Know BuildsWebs</h2>
              </div>
              <p className="mt-20">
                Get to know our leadership, mission, culture, and proven approach to
                scaling local revenue.
              </p>
            </div>
          </div>
          <div className="row">
            {aboutSections.map((item) => (
              <div key={item.href} className="col-lg-4 col-md-6">
                <div className="service-box-single mb-40">
                  <div className="service-box-content st-1">
                    <div className="service-box-content-icon st-1">
                      <i className={item.icon} />
                    </div>
                    <div className="service-box-content-text">
                      <h4>
                        <Link href={item.href}>{item.title}</Link>
                      </h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AuditCta
        heading="Ready to partner with an agency that cares about your bottom line?"
        body="Get in touch today for an honest, zero-obligation digital audit of your local search presence."
      />
    </>
  );
}
