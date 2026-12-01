"use client";

import { useState } from "react";
import styles from "./Footer.module.css";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubmitted(true);
    }
  };

  return (
    <div className={styles.newsletterBox}>
      <p className={styles.newsletterTitle}>Stay up to date. Subscribe to our Growth Newsletter</p>
      <p className={styles.newsletterSub}>
        Get high-ROI local SEO tactics, conversion audits &amp; digital engineering insights.
      </p>

      {submitted ? (
        <div className={styles.newsletterSuccess} role="status">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>Thank you! You’re subscribed to BuildsWebs Growth Dispatch.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.newsletterForm}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email"
            aria-label="Email address for newsletter"
            className={styles.newsletterInput}
            required
          />
          <button type="submit" className={styles.newsletterBtn}>
            <span>Submit</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </form>
      )}
    </div>
  );
}

