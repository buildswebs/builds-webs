"use client";

import { useState } from "react";

export default function ConsultationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hi BuildsWebs! I would like to request a consultation.\nName: ${name || "Not provided"}\nEmail: ${email || "Not provided"}\nGoal: ${goal || "Website / Growth / Custom Software"}`
    );
    window.open(`https://wa.me/918287593102?text=${message}`, "_blank");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: "var(--card)",
        padding: "28px",
        borderRadius: "var(--radius)",
        boxShadow: "var(--shadow-theme)",
        border: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
        }}
      >
        <label
          style={{
            fontSize: "13.5px",
            fontWeight: 600,
            color: "var(--foreground)",
            display: "block",
          }}
        >
          Your name
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            style={{
              marginTop: "8px",
              minHeight: "44px",
              width: "100%",
              border: "1px solid var(--input)",
              backgroundColor: "var(--background)",
              padding: "0 12px",
              fontSize: "14px",
              color: "var(--foreground)",
              borderRadius: "var(--radius)",
              outline: "none",
            }}
          />
        </label>

        <label
          style={{
            fontSize: "13.5px",
            fontWeight: 600,
            color: "var(--foreground)",
            display: "block",
          }}
        >
          Business email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@business.com"
            style={{
              marginTop: "8px",
              minHeight: "44px",
              width: "100%",
              border: "1px solid var(--input)",
              backgroundColor: "var(--background)",
              padding: "0 12px",
              fontSize: "14px",
              color: "var(--foreground)",
              borderRadius: "var(--radius)",
              outline: "none",
            }}
          />
        </label>
      </div>

      <label
        style={{
          marginTop: "16px",
          display: "block",
          fontSize: "13.5px",
          fontWeight: 600,
          color: "var(--foreground)",
        }}
      >
        What are you looking to grow?
        <textarea
          rows={3}
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Website, app, software, SEO, ads or automation..."
          style={{
            marginTop: "8px",
            width: "100%",
            border: "1px solid var(--input)",
            backgroundColor: "var(--background)",
            padding: "12px",
            fontSize: "14px",
            color: "var(--foreground)",
            borderRadius: "var(--radius)",
            outline: "none",
            fontFamily: "inherit",
          }}
        />
      </label>

      <button
        type="submit"
        style={{
          marginTop: "20px",
          display: "inline-flex",
          minHeight: "48px",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--primary)",
          padding: "0 20px",
          fontWeight: 600,
          fontSize: "15px",
          color: "var(--primary-foreground)",
          border: "none",
          borderRadius: "var(--radius)",
          cursor: "pointer",
          transition: "background-color 0.15s ease",
        }}
      >
        Request a consultation →
      </button>

      <p
        style={{
          marginTop: "12px",
          textAlign: "center",
          fontSize: "12.5px",
          color: "var(--muted-foreground)",
        }}
      >
        A focused first conversation. No hard sell.
      </p>
    </form>
  );
}

