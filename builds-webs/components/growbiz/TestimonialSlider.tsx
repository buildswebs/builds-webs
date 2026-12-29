"use client";

import { useState } from "react";

const PILLARS = [
  {
    icon: "flaticon-crm",
    title: "No jargon, just phone calls & enquiries",
    quote:
      "We measure our worth by the enquiries, customer calls, and footfall we generate for your business — not vanity metrics like impressions or clicks that don't convert.",
    meta: "BuildsWebs Promise · Greater Noida",
  },
  {
    icon: "flaticon-delivery-box",
    title: "Greater Noida based, nationwide reach",
    quote:
      "Headquartered in Greater Noida (NCR), our team understands the nuances of competitive urban markets as well as growing regional hubs across Uttar Pradesh, Delhi NCR, and nationwide.",
    meta: "Serving Local Businesses Across India",
  },
  {
    icon: "flaticon-consultation",
    title: "Transparent & honest agreements",
    quote:
      "No lock-in traps or hostage domains. You retain 100% ownership of your Google Business Profile, ad accounts, website code, and creative assets at all times.",
    meta: "100% Client Ownership Guarantee",
  },
];

export default function TestimonialSlider() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + PILLARS.length) % PILLARS.length);
  const next = () => setActive((i) => (i + 1) % PILLARS.length);

  return (
    <section
      className="testimonial-area st-1"
      style={{ backgroundImage: "url('/growbiz/img/bg/bg-shape.png')" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title mb-55 text-center">
              <div className="border-c-bottom">
                <p>Why Choose Us</p>
              </div>
              <h2>
                Why Businesses Across India <br /> Trust BuildsWebs
              </h2>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="testimonial-wrapper p-relative">
              <div className="testimonial-content-inner">
                {PILLARS.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`bw-test-slide${idx === active ? " active" : ""}`}
                  >
                    <div className="testimonial-single st-1 text-center">
                      <div
                        className="testimonial-img"
                        style={{
                          width: "90px",
                          height: "90px",
                          borderRadius: "50%",
                          background: "#6639ff",
                          color: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "34px",
                          margin: "0 auto 24px",
                          border: "6px solid #ffffff",
                          boxShadow: "0 10px 25px rgba(102,57,255,0.22)",
                        }}
                      >
                        <i className={item.icon} />
                      </div>
                      <p className="mb-30">{item.quote}</p>
                      <div className="testimonial-name">
                        <h5>{item.title}</h5>
                        <p>{item.meta}</p>
                      </div>
                      <ul className="testimonial-review" aria-label="Core pillar">
                        <li>
                          <i className="fas fa-check-circle" />
                        </li>
                        <li>
                          <i className="fas fa-check-circle" />
                        </li>
                        <li>
                          <i className="fas fa-check-circle" />
                        </li>
                        <li>
                          <i className="fas fa-check-circle" />
                        </li>
                        <li>
                          <i className="fas fa-check-circle" />
                        </li>
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
              <div className="testimonial-nav-1 testimonial-nav-arrow">
                <button
                  type="button"
                  className="testimonial1-button-prev bw-test-btn"
                  onClick={prev}
                  aria-label="Previous pillar"
                >
                  <i className="far fa-arrow-left" />
                </button>
                <button
                  type="button"
                  className="testimonial1-button-next bw-test-btn"
                  onClick={next}
                  aria-label="Next pillar"
                >
                  <i className="far fa-arrow-right" />
                </button>
              </div>
              <div className="testimonial-quote" aria-hidden="true">
                <i className="fal fa-quote-right" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
