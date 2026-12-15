# Editorial Workflow & Sanity Studio Publishing Guide

## 1. Content Lifecycle Statuses
Every blog post in Sanity Studio (`sanity/schemaTypes/postType.ts`) includes a **Publication Status** field:
1. `planned` — Topic added from the 30-topic backlog.
2. `researching` — Keyword intent and competitor gaps being checked in Google Search Console / Keyword Planner.
3. `draft` — Full draft written in Sanity Studio (excluded from `/blog`, `/blog/category/*`, and `/sitemap.xml`).
4. `in_review` — Fact-checked, internal links added, pricing/INR accuracy verified.
5. `approved` — Signed off for release.
6. `published` — Live on `/blog`, `/blog/[slug]`, and included in `/sitemap.xml`.
7. `archived` — Retired from public listings and sitemap.

> **Important:** Only posts with status `published` (or legacy posts without a `status` field) appear on the live website and in `sitemap.xml`.

---

## 2. How to Create & Publish an Article in Sanity Studio
1. Open `/studio` and select **Post → Create**.
2. Fill in **Content** fields:
   - **Title (H1 Headline):** Clear, plain-language H1 matching the search query.
   - **Slug (URL):** Clean lowercase hyphenated URL (e.g., `website-designing-cost-in-noida`).
   - **Author & Category:** Select genuine author and topic category.
   - **Main Image + Alt Text:** Upload optimized WebP/PNG/JPG with descriptive alt text.
   - **Body Content:** Answer the query in the first 2 paragraphs, use `H2` headings (articles with 3+ `H2` headings automatically generate a clickable Table of Contents), and include internal links to relevant `/services/*` pages.
3. Fill in **SEO & Google Ranking** fields:
   - **SEO Meta Title:** 50–60 characters (without adding `| BuildsWebs`—the layout template appends it automatically).
   - **SEO Meta Description:** 140–160 characters summarizing what the reader learns + CTA.
   - **Primary Keyword & Target Keywords:** Add verified primary/secondary queries.
   - **Related Service Slugs:** Add paths like `/services/website-design` or `/services/local-seo`.
   - **Contextual CTA Heading / Body:** Customize the bottom CTA to match the article intent.
4. Keep **Publication Status** as `draft` or `in_review` while editing; switch to `published` only after human review.

---

## 3. Post-Publish Checklist
1. Visit `/blog/[slug]` and confirm the Table of Contents, reading time, related services, and `BlogPosting` + `BreadcrumbList` JSON-LD render cleanly.
2. Verify `/sitemap.xml` lists the new URL.
3. Open **Google Search Console → URL Inspection**, test the live URL, and click **Request Indexing**.
4. Track performance via GA4 events (`blog_view`, `blog_cta_click`, `whatsapp_click`, `phone_click`, `audit_request`).
