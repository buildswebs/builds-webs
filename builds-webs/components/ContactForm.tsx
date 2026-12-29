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

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    city: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    handleWhatsAppSubmit();
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="get-in-touch">
      <div className="contact-heading">
        <h4>Get in Touch</h4>
      </div>

      {submitted ? (
        <div
          style={{
            padding: "28px",
            background: "#f5f5f5",
            borderLeft: "4px solid #6639ff",
            borderRadius: "4px",
          }}
        >
          <p style={{ margin: 0, fontWeight: 700, color: "#040021", fontSize: "17px" }}>
            Thank you, {formData.name || "there"}!
          </p>
          <p style={{ margin: "8px 0 20px", fontSize: "14.5px", color: "#8f98a8" }}>
            Your message has been received. Our team in Greater Noida will review
            your enquiry and get back to you promptly.
          </p>
          <button
            type="button"
            className="grb-btn"
            onClick={() => setSubmitted(false)}
          >
            Send Another Message
            <i className="fas fa-arrow-right" />
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-30">
              <input
                type="text"
                name="name"
                required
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
                maxLength={10}
                placeholder="10-Digit Phone Number *"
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
                placeholder="City & Business Name (e.g. Apex Clinic, Noida)"
                value={formData.city}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-12 mb-30">
              <textarea
                name="message"
                placeholder="Tell us about your current challenges, target audience, or timeline..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-12 d-flex flex-wrap gap-3">
              <button type="submit" disabled={loading}>
                <i className="fas fa-paper-plane" />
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
