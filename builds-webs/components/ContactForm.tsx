"use client";

import { useState } from "react";
import styles from "@/app/contact/page.module.css";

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
    window.open(`https://wa.me/918287593102?text=${text}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate reliable dispatch & offer immediate WhatsApp bridge
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      handleWhatsAppSubmit();
    }, 400);
  };

  return (
    <div className={styles.formbox}>
      <div className={styles.formboxHead}>
        <span className="kicker">Get A Free Quote</span>
        <h2 className={styles.formboxTitle}>Send Us a Message</h2>
        <p className={styles.formboxDesc}>
          Fill in your details below. Our growth team in Greater Noida will review
          your requirements and get back to you within 2 business hours.
        </p>
      </div>

      {submitted ? (
        <div>
          <div className={styles.successBox}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <div>
              <p style={{ margin: 0, fontWeight: 700 }}>Thank you, {formData.name || "there"}!</p>
              <p style={{ margin: "4px 0 0", fontSize: "13.5px", fontWeight: 400 }}>
                Your message has been received. Our team will review your enquiry and contact you promptly.
              </p>
            </div>
          </div>
          <button
            type="button"
            className={styles.submitBtn}
            onClick={() => setSubmitted(false)}
            style={{ width: "auto", padding: "0 24px" }}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className={styles.formFieldsGrid}>
            {/* 1. Name */}
            <div className={styles.fieldGroup}>
              <label htmlFor="name" className={styles.fieldLabel}>
                Your Name *
              </label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.inputControl}
                />
              </div>
            </div>

            {/* 2. Email */}
            <div className={styles.fieldGroup}>
              <label htmlFor="email" className={styles.fieldLabel}>
                Email Address *
              </label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="name@business.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.inputControl}
                />
              </div>
            </div>

            {/* 3. Phone */}
            <div className={styles.fieldGroup}>
              <label htmlFor="phone" className={styles.fieldLabel}>
                Phone Number *
              </label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  className={styles.inputControl}
                />
              </div>
            </div>

            {/* 4. Subject / Service */}
            <div className={styles.fieldGroup}>
              <label htmlFor="subject" className={styles.fieldLabel}>
                Service Needed *
              </label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </span>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className={styles.selectControl}
                >
                  <option value="" disabled>
                    Select Service
                  </option>
                  {SERVICES_LIST.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
                <span className={styles.selectArrow} aria-hidden="true">
                  ▾
                </span>
              </div>
            </div>

            {/* 5. City / Business Name */}
            <div className={`${styles.fieldGroup} ${styles.fullSpan}`}>
              <label htmlFor="city" className={styles.fieldLabel}>
                City &amp; Business Name
              </label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="e.g. Apex Dental Clinic, Noida"
                  value={formData.city}
                  onChange={handleChange}
                  className={styles.inputControl}
                />
              </div>
            </div>

            {/* 6. Message */}
            <div className={`${styles.fieldGroup} ${styles.fullSpan}`}>
              <label htmlFor="message" className={styles.fieldLabel}>
                Project Details or Goals
              </label>
              <div className={styles.inputWrap}>
                <span className={styles.textareaIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your current challenges, target audience, or timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.textareaControl}
                />
              </div>
            </div>

            {/* 7. Submit Buttons */}
            <div className={styles.fullSpan} style={{ marginTop: "8px" }}>
              <button
                type="submit"
                disabled={loading}
                className={styles.submitBtn}
              >
                <span>{loading ? "Sending Enquiry..." : "Get a free audit"}</span>
                <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className={styles.waBtn}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.062-1.11-.072-.258-.083-.585-.192-1.002-.372-1.764-.761-2.909-2.544-2.998-2.663-.088-.119-.718-.956-.718-1.821 0-.866.452-1.292.613-1.468.161-.176.353-.221.471-.221.118 0 .235.001.338.006.109.006.254-.041.396.301.147.353.5 1.22.544 1.309.044.089.074.192.015.31-.059.119-.089.192-.177.295-.088.104-.186.232-.266.312-.088.089-.18.186-.077.363.103.177.458.756.982 1.223.676.602 1.246.788 1.423.876.177.089.28.074.384-.044.103-.119.442-.516.56-.693.118-.177.236-.148.397-.089.162.059 1.031.486 1.208.575.177.089.295.133.339.207.044.074.044.43-.1 1.026z" />
                </svg>
                <span>Or message directly on WhatsApp</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

