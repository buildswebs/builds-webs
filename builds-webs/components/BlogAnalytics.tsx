"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName:
    | "blog_view"
    | "blog_cta_click"
    | "whatsapp_click"
    | "phone_click"
    | "audit_request"
    | "generate_lead",
  params?: Record<string, string | number>
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params || {});
  }
}

export default function BlogAnalytics({
  slug,
  category,
}: {
  slug: string;
  category?: string;
}) {
  useEffect(() => {
    trackEvent("blog_view", {
      article_slug: slug,
      article_category: category || "uncategorized",
    });

    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";

      if (href.includes("wa.me")) {
        trackEvent("whatsapp_click", { article_slug: slug });
        trackEvent("blog_cta_click", { article_slug: slug, cta_type: "whatsapp" });
      } else if (href.startsWith("tel:")) {
        trackEvent("phone_click", { article_slug: slug });
        trackEvent("blog_cta_click", { article_slug: slug, cta_type: "phone" });
      } else if (href.includes("/free-audit") || href.includes("/contact")) {
        trackEvent("audit_request", { article_slug: slug });
        trackEvent("blog_cta_click", { article_slug: slug, cta_type: "audit_page" });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [slug, category]);

  return null;
}
