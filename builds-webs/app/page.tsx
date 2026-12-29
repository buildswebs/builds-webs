import type { Metadata } from "next";
import Link from "next/link";
import HeroSlider from "@/components/growbiz/HeroSlider";
import TestimonialSlider from "@/components/growbiz/TestimonialSlider";
import PortfolioCarousel from "@/components/growbiz/PortfolioCarousel";
import GrowbizReveal from "@/components/GrowbizReveal";
import { getSortedClientProjects } from "@/data/clients";
import { sanityFetch } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import { urlForImage, type SanityImageSource } from "@/sanity/lib/image";

export const metadata: Metadata = {
  title:
    "BuildsWebs | Local SEO, Web Development & Custom Software Services India",
  description:
    "BuildsWebs is a digital growth and development agency in Greater Noida. We help Indian businesses scale with local SEO, Google Ads, high-performance websites, and bespoke custom software engineering.",
  alternates: { canonical: "https://www.buildswebs.com/" },
};

export const revalidate = 60;

const WA_AUDIT_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business.";

const INDUSTRIES = [
  { label: "Clinics", icon: "flaticon-healthcare" },
  { label: "Coaching Institutes", icon: "flaticon-creative-team" },
  { label: "Real Estate", icon: "flaticon-delivery-box" },
  { label: "Restaurants", icon: "flaticon-consultation" },
  { label: "Local Businesses", icon: "flaticon-crm" },
];

const SERVICES = [
  {
    title: "Local SEO & Maps",
    desc: "Top 3 Google Maps rankings and local organic search optimization so nearby customers find you first.",
    href: "/services/local-seo",
    icon: "flaticon-analytics",
  },
  {
    title: "Google & Meta Ads",
    desc: "High-intent search campaigns and targeted social funnels engineered to generate qualified enquiries.",
    href: "/services/google-ads",
    icon: "flaticon-digital-marketing",
  },
  {
    title: "WhatsApp Marketing",
    desc: "Instant lead capture, quick replies, and automated follow-up funnels on the number customers already use.",
    href: "/services/whatsapp-automation",
    icon: "flaticon-consultation",
  },
  {
    title: "UI/UX & Landing Pages",
    desc: "High-converting wireframes, fast single-purpose pages, and responsive design systems built to maximize conversions.",
    href: "/services/website-design",
    icon: "flaticon-idea",
  },
  {
    title: "Ecommerce Platforms",
    desc: "Fast online stores with secure checkout, payment integrations, catalog management, and automated order handling.",
    href: "/services/ecommerce-development",
    icon: "flaticon-new-product",
  },
  {
    title: "Custom Web Apps & CRM",
    desc: "Full-stack web software, administrative dashboards, and custom CRM systems tailored to scale your operations.",
    href: "/services/custom-software",
    icon: "flaticon-web-maintenance",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Audit",
    desc: "We review your Google Business Profile, website and the searches your customers use.",
  },
  {
    num: "02",
    title: "Plan",
    desc: "You get a written list of fixes, ordered by what is likely to bring the most enquiries.",
  },
  {
    num: "03",
    title: "Build",
    desc: "We fix listings, pages and ads, and set up WhatsApp so enquiries reach you quickly.",
  },
  {
    num: "04",
    title: "Review",
    desc: "We go through the enquiries with you each month and change what is not working.",
  },
];

interface RawPost {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  mainImage?: SanityImageSource & { alt?: string };
}

export default async function HomePage() {
  const clients = getSortedClientProjects();
  let recentPosts: RawPost[] = [];
  try {
    const all = await sanityFetch<RawPost[]>({ query: POSTS_QUERY, revalidate: 60 });
    recentPosts = all.slice(0, 3);
  } catch {
    recentPosts = [];
  }

  return (
    <>
      {/* 1. Hero Slider matching Growbiz index.html */}
      <HeroSlider />

      {/* 2. Target Industries Strip in Growbiz brand-area slot */}
      <div className="brand-area pt-100 pb-100">
        <div className="container">
          <GrowbizReveal>
            <div className="row justify-content-center align-items-center text-center g-4">
              {INDUSTRIES.map((item) => (
                <div key={item.label} className="col-6 col-md-4 col-lg">
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      gap: "10px",
                      padding: "20px 12px",
                      borderRadius: "4px",
                      border: "1px solid #f0eff5",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <i
                      className={item.icon}
                      style={{ fontSize: "34px", color: "#6639ff" }}
                      aria-hidden="true"
                    />
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#040021",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GrowbizReveal>
        </div>
      </div>

      {/* 3. About / Our Approach Section matching Growbiz about__area */}
      <section id="approach" className="about__area pb-100">
        <div className="container">
          <GrowbizReveal>
            <div className="row">
              <div className="col-xl-6 col-lg-5">
                <div className="about__img p-relative mb-30">
                  <div className="about__img-inner">
                    <img
                      src="/growbiz/img/about/about.jpg"
                      alt="BuildsWebs team planning local SEO and web engineering strategy"
                    />
                  </div>
                  <div className="p-element">
                    <div className="ab-border d-none d-lg-block" />
                    <div className="award">
                      <img src="/growbiz/img/icon/batch.png" alt="" />
                      <p>Free Written Digital Audit</p>
                    </div>
                    <div className="ab-image">
                      <img
                        src="/growbiz/img/about/abp-img.png"
                        alt="Digital growth analysis"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-xl-6 col-lg-7">
                <div className="about__content mb-30">
                  <div className="section-title mb-30">
                    <div className="border-left">
                      <p>Our Approach</p>
                    </div>
                    <h2>A website is not the goal. More enquiries are.</h2>
                  </div>
                  <p>
                    Most agencies sell a website or an app and hand it over at
                    launch. We start from the result you need and work backwards.
                    Based in Greater Noida, serving businesses in any city in
                    India.
                  </p>
                  <ul className="about-points">
                    <li>
                      <div className="points-heading">
                        <div className="p-icon">
                          <i className="flaticon-team" />
                        </div>
                        <h5>What most agencies sell</h5>
                      </div>
                      <p>
                        A website or an app, delivered on a date. After launch,
                        getting customers to it is your problem.
                      </p>
                    </li>
                    <li>
                      <div className="points-heading">
                        <div className="p-icon">
                          <i className="flaticon-creative-team" />
                        </div>
                        <h5>What we do</h5>
                      </div>
                      <p>
                        We look at how customers in your area search, fix what
                        keeps you from appearing, and keep checking whether
                        enquiries are actually coming in.
                      </p>
                    </li>
                  </ul>
                  <div className="about__btn st-1">
                    <Link href="/about" className="grb-btn st-1">
                      Read More
                      <i className="fas fa-arrow-right" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </GrowbizReveal>
        </div>
      </section>

      {/* 4. Services Section matching Growbiz service__area grey-bg */}
      <section id="services" className="service__area grey-bg pt-120 pb-90">
        <div className="container">
          <GrowbizReveal>
            <div className="row">
              <div className="col-lg-6">
                <div className="section-title mb-55">
                  <div className="border-left">
                    <p>Our Services</p>
                  </div>
                  <h2>Digital Growth &amp; Engineering Services</h2>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="service__text mb-30">
                  <p>
                    We engineer an interconnected system — attracting high-intent
                    nearby buyers through local search and ads, converting them
                    with fast web experiences, and streamlining operations with
                    custom software.
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              {SERVICES.map((svc) => (
                <div key={svc.title} className="col-lg-4 col-md-6">
                  <div className="single__service text-center mb-30">
                    <span className="service__icon">
                      <Link href={svc.href} aria-label={svc.title}>
                        <i className={svc.icon} />
                      </Link>
                    </span>
                    <h4>
                      <Link href={svc.href}>{svc.title}</Link>
                    </h4>
                    <p>{svc.desc}</p>
                    <Link href={svc.href} className="service__btn">
                      <i className="fas fa-plus" />
                      Read More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </GrowbizReveal>
        </div>
      </section>

      {/* 5. Process / How We Work matching Growbiz choosing__area */}
      <section id="process" className="choosing__area pt-120 pb-90">
        <div className="container">
          <GrowbizReveal>
            <div className="row">
              <div className="col-lg-6">
                <div className="choosing__img mb-30">
                  <img
                    src="/growbiz/img/about/choosing.jpg"
                    alt="BuildsWebs 4-step local SEO and web development process"
                  />
                  <div className="subscribe">
                    <a
                      href={WA_AUDIT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp BuildsWebs"
                    >
                      <i className="fab fa-whatsapp" />
                    </a>
                    <div className="subscribe__text">
                      <h4>
                        <a
                          href={WA_AUDIT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Free Written Audit
                        </a>
                      </h4>
                      <p>Reply within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="section-title mb-55">
                  <div className="border-left">
                    <p>Process</p>
                  </div>
                  <h2>How We Work From Audit to Enquiries</h2>
                </div>
                <div className="choosing__information mb-30">
                  <ul>
                    {PROCESS_STEPS.map((step) => (
                      <li key={step.num}>
                        <div className="choosing__number">
                          <span>{step.num}</span>
                        </div>
                        <div className="choosing__text">
                          <h5>{step.title}</h5>
                          <p>{step.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </GrowbizReveal>
        </div>
      </section>

      {/* 6. Counter / Honest Promise Banner matching Growbiz counter__area */}
      <section
        className="counter__area pt-110 pb-90"
        style={{ backgroundImage: "url('/growbiz/img/bg/counter-bg.jpg')" }}
      >
        <div className="container">
          <GrowbizReveal>
            <div className="row align-items-center counter-head">
              <div className="col-lg-9 col-md-8">
                <div className="counter-left">
                  <div className="section-title mb-60">
                    <h2 className="white-color">
                      Do You Have Any Projects in Your Mind?
                    </h2>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-4">
                <div className="counter-right mb-30">
                  <Link href="/contact" className="grb-border-btn">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>

            <div className="counter-inner">
              <div className="counter-content">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="counter-content-left mb-30">
                      <div className="section-title mb-40">
                        <h2>
                          Built for Businesses Customers Search{" "}
                          <span>By Area</span>
                        </h2>
                      </div>
                      <p>
                        No one can promise a ranking, and we will not. What we do
                        promise is a clear, written list of what is holding your
                        business back.
                      </p>
                      <ul className="counter-items">
                        <li className="single-counter">
                          <div className="single-counter-icon">
                            <i className="flaticon-new-product" />
                          </div>
                          <div className="single-counter-text">
                            <h3>10+</h3>
                            <p>Core Services</p>
                          </div>
                        </li>
                        <li className="single-counter">
                          <div className="single-counter-icon">
                            <i className="flaticon-delivery-box" />
                          </div>
                          <div className="single-counter-text">
                            <h3>4 Steps</h3>
                            <p>Clear Process</p>
                          </div>
                        </li>
                        <li className="single-counter">
                          <div className="single-counter-icon">
                            <i className="flaticon-consultation" />
                          </div>
                          <div className="single-counter-text">
                            <h3>24 Hrs</h3>
                            <p>Audit Report</p>
                          </div>
                        </li>
                        <li className="single-counter">
                          <div className="single-counter-icon">
                            <i className="flaticon-crm" />
                          </div>
                          <div className="single-counter-text">
                            <h3>India</h3>
                            <p>Pan-India Service</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="counter-content-right text-end mb-30">
                      <div className="counter-right-img">
                        <div className="dot-dot">
                          <img src="/growbiz/img/shape/dot-dot.png" alt="" />
                        </div>
                        <img
                          src="/growbiz/img/bg/counter-right-img.png"
                          alt="BuildsWebs digital strategy review"
                        />
                        <div className="experience-text">
                          <p>
                            <span>24h</span>Written Audit
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GrowbizReveal>
        </div>
      </section>

      {/* 7. Trust Pillars Carousel matching Growbiz testimonial-area st-1 */}
      <TestimonialSlider />

      {/* 8. Portfolio / Client Websites matching Growbiz portfolio-area */}
      <PortfolioCarousel clients={clients} />

      {/* 9. Recent Blogs matching Growbiz blog-area */}
      <section className="blog-area grey-bg pt-120 pb-90">
        <div className="container">
          <GrowbizReveal>
            <div className="row align-items-center counter-head">
              <div className="col-lg-6 col-md-8">
                <div className="blog-left">
                  <div className="section-title mb-55">
                    <div className="border-left">
                      <p>Blog Posts</p>
                    </div>
                    <h2>Our Recent Blogs</h2>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-4">
                <div className="blog-right mb-30 f-right">
                  <Link href="/blog" className="grb-btn">
                    Read More
                  </Link>
                </div>
              </div>
            </div>

            {recentPosts.length === 0 ? (
              <div className="row">
                <div className="col-12">
                  <div
                    style={{
                      padding: "36px",
                      background: "#f5f5f5",
                      borderRadius: "6px",
                      textAlign: "center",
                    }}
                  >
                    <p style={{ color: "#040021", fontWeight: 600, marginBottom: "10px" }}>
                      Practical guides on local SEO, Google Ads &amp; websites are coming soon.
                    </p>
                    <Link href="/blog" className="grb-border-btn st-1">
                      Visit Blog
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="row">
                {recentPosts.map((post, idx) => {
                  const dt = post.publishedAt ? new Date(post.publishedAt) : new Date();
                  const day = String(dt.getDate()).padStart(2, "0");
                  const monthYear = dt.toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                  });
                  const imgUrl =
                    urlForImage(post.mainImage)?.width(640).fit("max").url() ||
                    `/growbiz/img/blog/blog${(idx % 3) + 1}.jpg`;
                  return (
                    <div key={post._id} className="col-lg-4 col-md-6">
                      <div className="blog-single mb-30 p-relative">
                        <div className="blog-date">
                          <div className="blog-date-shape">
                            <img src="/growbiz/img/shape/blog-date-shape.png" alt="" />
                          </div>
                          <i className="fal fa-calendar-alt" />
                          <span>{day}</span>
                          <p>{monthYear}</p>
                        </div>
                        <div className="blog-img" style={{ background: "#f7f5fc" }}>
                          <Link href={`/blog/${post.slug}`}>
                            <img
                              src={imgUrl}
                              alt={post.mainImage?.alt || post.title}
                              style={{
                                width: "100%",
                                aspectRatio: "16 / 10",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                          </Link>
                        </div>
                        <div className="blog-content">
                          <h4>
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                          </h4>
                          {post.excerpt && <p>{post.excerpt}</p>}
                          <Link href={`/blog/${post.slug}`} className="read-btn">
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </GrowbizReveal>
        </div>
      </section>
    </>
  );
}
