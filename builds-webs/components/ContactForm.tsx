"use client";

import { useState } from "react";

const SERVICES_LIST = [
  "Local SEO & Google Maps",
  "Google Business Profile Optimization",
  "Google & Meta Ads Management",
  "Website Design & Development",
  "E-Commerce Store Development",
  "WhatsApp Automation & Marketing",
  "Custom Software & CRM Engineering",
  "Free Digital Growth Audit",
  "Other Inquiry",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  city: "",
  message: "",
  website: "", // hidden honeypot
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleWhatsAppSubmit = () => {
    const text = encodeURIComponent(
      `*New Inquiry via BuildsWebs Contact Form*\n\n` +
        `*Name:* ${formData.name || "Not provided"}\n` +
        `*Phone:* ${formData.phone || "Not provided"}\n` +
        `*Email:* ${formData.email || "Not provided"}\n` +
        `*Service:* ${formData.subject || "General Inquiry"}\n` +
        `*City/Business:* ${formData.city || "Not provided"}\n` +
        `*Message:* ${formData.message || "I would like to discuss digital growth services."}`
    );
    window.open(
      `https://wa.me/918287593102?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || data.ok === false) {
        setError(
          data.error ||
            "Could not submit your enquiry right now. Please try WhatsApp directly."
        );
        return;
      }

      setSubmittedName(formData.name.trim());
      setFormData(INITIAL_FORM);
      setSubmitted(true);
    } catch {
      setError(
        "Network error while sending your enquiry. Please check your connection or use WhatsApp directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="get-in-touch">
      <div className="contact-heading">
        <h4>Get in Touch</h4>
      </div>

      {submitted ? (
        <div
          role="status"
          style={{
            padding: "28px",
            background: "#f5f5f5",
            borderLeft: "4px solid #6639ff",
            borderRadius: "4px",
          }}
        >
          <p style={{ margin: 0, fontWeight: 700, color: "#040021", fontSize: "17px" }}>
            Thank you, {submittedName || "there"}!
          </p>
          <p style={{ margin: "8px 0 20px", fontSize: "14.5px", color: "#555b6d" }}>
            Your enquiry has been saved. Our team in Greater Noida will review
            your details and get back to you promptly.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <button
              type="button"
              className="grb-btn"
              onClick={() => setSubmitted(false)}
            >
              Send Another Message
              <i className="fas fa-arrow-right" />
            </button>
            <a
              href="https://wa.me/918287593102"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#25d366",
                color: "#ffffff",
                padding: "0 24px",
                height: "52px",
                fontWeight: 500,
                fontSize: "14px",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                borderRadius: "3px",
              }}
            >
              <i className="fab fa-whatsapp" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Hidden honeypot field for spam bots */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-10000px",
              width: "1px",
              height: "1px",
              overflow: "hidden",
            }}
          >
            <label htmlFor="bw-website">Website</label>
            <input
              id="bw-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          {error && (
            <div
              role="alert"
              style={{
                marginBottom: "20px",
                padding: "14px 18px",
                background: "#fff2f2",
                borderLeft: "4px solid #d93025",
                color: "#8a1c1c",
                fontSize: "14px",
                borderRadius: "4px",
              }}
            >
              {error}
            </div>
          )}

          <div className="row">
            <div className="col-md-6 mb-30">
              <input
                type="text"
                name="name"
                required
                maxLength={120}
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6 mb-30">
              <input
                type="email"
                name="email"
                required
                maxLength={160}
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6 mb-30">
              <input
                type="tel"
                name="phone"
                required
                maxLength={20}
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6 mb-30">
              <select
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                style={{
                  width: "100%",
                  height: "60px",
                  border: 0,
                  background: "#f5f5f5",
                  padding: "0 20px",
                  color: formData.subject ? "#040021" : "#8f98a8",
                  fontSize: "15px",
                }}
              >
                <option value="" disabled>
                  Select Service Needed *
                </option>
                {SERVICES_LIST.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-12 mb-30">
              <input
                type="text"
                name="city"
                maxLength={160}
                placeholder="City & Business Name (e.g. Apex Clinic, Noida)"
                value={formData.city}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-12 mb-30">
              <textarea
                name="message"
                maxLength={2000}
                placeholder="Tell us about your current challenges, target audience, or timeline..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-12 d-flex flex-wrap gap-3">
              <button type="submit" disabled={loading}>
                <i className={loading ? "fas fa-spinner fa-spin" : "fas fa-paper-plane"} />
                {loading ? "SENDING..." : "SUBMIT"}
              </button>
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                style={{
                  background: "#25d366",
                  color: "#ffffff",
                  border: 0,
                  padding: "0 28px",
                  height: "56px",
                  fontWeight: 500,
                  fontSize: "14px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <i className="fab fa-whatsapp" />
                WhatsApp Directly
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
