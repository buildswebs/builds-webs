"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const WA_AUDIT_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business.";

const SLIDES = [
  {
    bg: "/growbiz/img/hero/banner1.jpg",
    kicker: "Digital Growth & Web Engineering Agency",
    title: "Local SEO, Ads & Websites That Bring Enquiries",
    ctaLabel: "Get a Free Audit",
    ctaHref: WA_AUDIT_URL,
    external: true,
    secondaryLabel: "How We Work",
    secondaryHref: "#process",
  },
  {
    bg: "/growbiz/img/hero/banner3.jpg",
    kicker: "Greater Noida · Serving Businesses Across India",
    title: "Rank First When Nearby Customers Search",
    ctaLabel: "Explore Services",
    ctaHref: "/services",
    external: false,
    secondaryLabel: "Our Projects",
    secondaryHref: "/projects",
  },
  {
    bg: "/growbiz/img/hero/banner2.jpg",
    kicker: "Fast Websites & Custom Software",
    title: "Built For Calls, Leads & Real Growth",
    ctaLabel: "Contact Us",
    ctaHref: "/contact",
    external: false,
    secondaryLabel: "Free Audit Guide",
    secondaryHref: "/free-audit",
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setActive((i) => (i + 1) % SLIDES.length);

  return (
    <section className="slider-area p-relative fix">
      <div className="slider-active">
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === active;
          const HeadingTag = idx === 0 ? "h1" : "h2";
          return (
            <div
              key={slide.bg}
              className={`single-slider slider-height slider-overlay bw-hero-slide${
                isCurrent ? " active" : ""
              }`}
              style={{ position: "relative" }}
            >
              <div
                className="slide-bg"
                style={{ backgroundImage: `url('${slide.bg}')` }}
              />
              <div className="container" style={{ position: "relative", zIndex: 2 }}>
                <div className="row">
                  <div className="col-lg-9">
                    <div className="hero-content">
                      <div className="hero-bg-shape">
                        <div className="hero-s-1">
                          <img src="/growbiz/img/shape/hero-s-1.png" alt="" />
                        </div>
                        <div className="hero-s-2">
                          <img src="/growbiz/img/shape/hero-s-2.png" alt="" />
                        </div>
                      </div>
                      <p className="hero-kicker-anim">{slide.kicker}</p>
                      <HeadingTag
                        style={{
                          fontSize: "clamp(34px, 5.2vw, 68px)",
                          fontWeight: 900,
                          color: "#ffffff",
                          textTransform: "uppercase",
                          lineHeight: 1.1,
                          marginBottom: "38px",
                        }}
                      >
                        {slide.title}
                      </HeadingTag>
                      <div className="hero-content-btn">
                        {slide.external ? (
                          <a
                            href={slide.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="grb-btn"
                          >
                            {slide.ctaLabel}
                          </a>
                        ) : (
                          <Link href={slide.ctaHref} className="grb-btn">
                            {slide.ctaLabel}
                          </Link>
                        )}
                      </div>
                      <div className="hero-video-btn">
                        <Link
                          className="grb-video"
                          href={slide.secondaryHref}
                          aria-label={slide.secondaryLabel}
                        >
                          <i className="fas fa-play" />
                        </Link>
                        <p>{slide.secondaryLabel}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="slider-nav">
          <button type="button" onClick={prev} aria-label="Previous slide">
            <i className="far fa-arrow-left" />
          </button>
          <button type="button" onClick={next} aria-label="Next slide">
            <i className="far fa-arrow-right" />
          </button>
        </div>
      </div>
    </section>
  );
}
