"use client";

import { useState } from "react";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div
        className="mb-30"
        role="status"
        style={{
          background: "rgba(102, 57, 255, 0.22)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          borderRadius: "4px",
          padding: "16px 22px",
          color: "#ffffff",
          fontSize: "15px",
          fontWeight: 500,
        }}
      >
        <i className="fas fa-check-circle" style={{ color: "#ffc400", marginRight: "10px" }} />
        Thank you! You’re subscribed to BuildsWebs Growth Dispatch.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="subscribe-form mb-30">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email..."
        aria-label="Email address for newsletter"
        required
      />
      <button type="submit">
        <i className="fas fa-paper-plane" />
        Subscribe Us
      </button>
    </form>
  );
}
