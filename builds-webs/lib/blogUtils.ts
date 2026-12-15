import type { PortableTextBlock } from "next-sanity";

export function slugifyText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function estimateReadingTimeFromChars(charCount?: number): number {
  if (!charCount || charCount <= 0) return 3;
  // Average ~5 chars per word, ~200 words per minute => ~1000 chars/min
  return Math.max(2, Math.ceil(charCount / 1000));
}

export function estimateReadingTimeFromBlocks(blocks?: PortableTextBlock[]): number {
  if (!blocks || blocks.length === 0) return 3;
  let words = 0;
  for (const block of blocks) {
    if (block._type === "block" && Array.isArray(block.children)) {
      for (const child of block.children) {
        if (typeof (child as { text?: string }).text === "string") {
          words += (child as { text: string }).text.trim().split(/\s+/).filter(Boolean).length;
        }
      }
    }
  }
  return Math.max(2, Math.ceil(words / 200));
}

export interface TocHeading {
  id: string;
  text: string;
}

/**
 * Normalizes Portable Text heading levels when an article starts with H3
 * without any H2 (prevents skipped H1 -> H3 hierarchy and enables TOC).
 */
export function normalizeHeadingBlocks(blocks?: PortableTextBlock[]): PortableTextBlock[] {
  if (!blocks || blocks.length === 0) return [];
  const hasH2 = blocks.some((b) => b._type === "block" && b.style === "h2");
  if (hasH2) return blocks;

  return blocks.map((b) => {
    if (b._type !== "block") return b;
    if (b.style === "h3") return { ...b, style: "h2" };
    if (b.style === "h4") return { ...b, style: "h3" };
    return b;
  });
}

export function extractTocHeadings(blocks?: PortableTextBlock[]): TocHeading[] {
  const normalized = normalizeHeadingBlocks(blocks);
  if (normalized.length === 0) return [];
  const headings: TocHeading[] = [];
  for (const block of normalized) {
    if (block._type === "block" && block.style === "h2" && Array.isArray(block.children)) {
      const text = block.children
        .map((c) => (typeof (c as { text?: string }).text === "string" ? (c as { text: string }).text : ""))
        .join("")
        .trim();
      if (text) {
        headings.push({ id: slugifyText(text), text });
      }
    }
  }
  return headings;
}

export const SERVICE_METADATA_MAP: Record<string, { label: string; ctaHeading: string; ctaBody: string }> = {
  "/services/website-design": {
    label: "Website Development Services",
    ctaHeading: "Need a fast, enquiry-focused business website?",
    ctaBody: "Request a free website review or quotation tailored to your business goals and budget.",
  },
  "/services/local-seo": {
    label: "Local SEO Services",
    ctaHeading: "Want to rank higher on Google in your city?",
    ctaBody: "Ask for a free local SEO audit showing what is holding your rankings back.",
  },
  "/services/google-business-profile": {
    label: "Google Business Profile Optimization",
    ctaHeading: "Not getting calls from Google Maps?",
    ctaBody: "Request a free Google Business Profile audit and checklist for your location.",
  },
  "/services/google-ads": {
    label: "Google Ads Management",
    ctaHeading: "Want a review of your Google Ads spend?",
    ctaBody: "Get a free ad account review to spot wasted clicks and lower your cost per lead.",
  },
  "/services/meta-ads": {
    label: "Meta Ads Management",
    ctaHeading: "Looking to generate leads on Instagram & Facebook?",
    ctaBody: "Ask for a free Meta Ads funnel review with Click-to-WhatsApp lead tracking.",
  },
  "/services/whatsapp-automation": {
    label: "WhatsApp Automation",
    ctaHeading: "Want to reply to every WhatsApp enquiry automatically?",
    ctaBody: "Book a free WhatsApp automation consultation to capture and qualify leads 24/7.",
  },
  "/services/ai-automation": {
    label: "AI & Workflow Automation",
    ctaHeading: "Tired of manual CRM updates and follow-ups?",
    ctaBody: "Request a free workflow automation audit for WhatsApp replies, CRM sync, and reporting.",
  },
  "/services/ecommerce-development": {
    label: "E-commerce Development",
    ctaHeading: "Planning an online store with UPI & fast checkout?",
    ctaBody: "Talk to our team for a free e-commerce architecture and cost estimate.",
  },
  "/services/mobile-app-development": {
    label: "Mobile App Development",
    ctaHeading: "Planning an Android, iOS, or PWA app?",
    ctaBody: "Share your app workflow for a free technical scope and timeline estimate.",
  },
  "/services/custom-software": {
    label: "Custom Software & CRM Development",
    ctaHeading: "Outgrowing spreadsheets and off-the-shelf tools?",
    ctaBody: "Schedule a free consultation to scope your custom CRM, portal, or internal dashboard.",
  },
};

export function inferServiceFromCategory(category?: string): string {
  const c = (category || "").toLowerCase();
  if (c.includes("seo") && c.includes("map")) return "/services/google-business-profile";
  if (c.includes("seo")) return "/services/local-seo";
  if (c.includes("meta") || c.includes("facebook") || c.includes("instagram")) return "/services/meta-ads";
  if (c.includes("ads")) return "/services/google-ads";
  if (c.includes("whatsapp")) return "/services/whatsapp-automation";
  if (c.includes("ai") || c.includes("automation")) return "/services/ai-automation";
  if (c.includes("commerce")) return "/services/ecommerce-development";
  if (c.includes("mobile") || c.includes("app")) return "/services/mobile-app-development";
  if (c.includes("crm") || c.includes("software")) return "/services/custom-software";
  return "/services/website-design";
}
