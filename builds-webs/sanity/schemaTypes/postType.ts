import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Post",
  type: "document",
  groups: [
    {
      name: "content",
      title: "Content",
      default: true,
    },
    {
      name: "seo",
      title: "SEO & Google Ranking",
    },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title (H1 Headline)",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug (URL)",
      group: "content",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "author",
      type: "reference",
      title: "Author",
      group: "content",
      to: { type: "author" },
    }),
    defineField({
      name: "mainImage",
      type: "image",
      title: "Main image",
      group: "content",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text (for Google Image SEO)",
        },
      ],
    }),
    defineField({
      name: "category",
      type: "reference",
      title: "Category",
      group: "content",
      to: { type: "category" },
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      title: "Published at",
      group: "content",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "updatedAt",
      type: "datetime",
      title: "Last updated at",
      group: "content",
      description: "Update this date only when substantive edits are made.",
    }),
    defineField({
      name: "status",
      type: "string",
      title: "Publication Status",
      group: "content",
      initialValue: "published",
      options: {
        list: [
          { title: "Planned", value: "planned" },
          { title: "Researching", value: "researching" },
          { title: "Draft", value: "draft" },
          { title: "In Review", value: "in_review" },
          { title: "Approved", value: "approved" },
          { title: "Published", value: "published" },
          { title: "Archived", value: "archived" },
        ],
      },
    }),
    defineField({
      name: "featured",
      type: "boolean",
      title: "Featured Article",
      group: "content",
      initialValue: false,
    }),
    defineField({
      name: "tags",
      type: "array",
      title: "Tags",
      group: "content",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "excerpt",
      type: "text",
      title: "Excerpt",
      group: "content",
      rows: 3,
      description: "Brief summary shown on blog card",
      validation: (Rule) => Rule.max(260),
    }),
    defineField({
      name: "body",
      type: "blockContent",
      title: "Body Content",
      group: "content",
    }),

    // ─── Dedicated SEO Fields ───────────────────────────────────────
    defineField({
      name: "seoTitle",
      type: "string",
      title: "SEO Meta Title",
      group: "seo",
      description:
        "The title shown in Google search results. Recommended: 50–60 characters. Leave blank to default to the blog title.",
      validation: (Rule) =>
        Rule.max(70).warning("Titles over 60–70 characters may get truncated by Google"),
    }),
    defineField({
      name: "seoDescription",
      type: "text",
      title: "SEO Meta Description",
      group: "seo",
      rows: 3,
      description:
        "The summary shown under your title in Google search results. Recommended: 140–160 characters. Leave blank to default to the excerpt.",
      validation: (Rule) =>
        Rule.max(160).warning("Descriptions over 160 characters may get truncated by Google"),
    }),
    defineField({
      name: "seoKeywords",
      type: "array",
      title: "Target Keywords",
      group: "seo",
      description: "Key search queries you want this blog to rank for (e.g. 'local seo greater noida')",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "primaryKeyword",
      type: "string",
      title: "Primary Keyword",
      group: "seo",
    }),
    defineField({
      name: "searchIntent",
      type: "string",
      title: "Search Intent",
      group: "seo",
      options: {
        list: [
          { title: "Commercial Investigation", value: "commercial" },
          { title: "Problem-Solving Informational", value: "informational" },
          { title: "Transactional / Local", value: "transactional" },
          { title: "Brand / Educational", value: "educational" },
        ],
      },
    }),
    defineField({
      name: "canonicalUrl",
      type: "url",
      title: "Custom Canonical URL",
      group: "seo",
      description: "Optional override. Leave blank to auto-use https://www.buildswebs.com/blog/[slug].",
    }),
    defineField({
      name: "relatedServices",
      type: "array",
      title: "Related Service Slugs",
      group: "seo",
      description: "e.g. /services/website-design, /services/local-seo",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "ctaHeading",
      type: "string",
      title: "Contextual CTA Heading",
      group: "seo",
    }),
    defineField({
      name: "ctaBody",
      type: "text",
      title: "Contextual CTA Body",
      group: "seo",
      rows: 2,
    }),
    defineField({
      name: "references",
      type: "array",
      title: "References & Sources",
      group: "seo",
      description: "Credible external or official sources cited in this article.",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string", title: "Source Title" },
            { name: "url", type: "url", title: "Source URL" },
            { name: "publisher", type: "string", title: "Publisher / Organization" },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "mainImage",
    },
    prepare(selection) {
      const { author } = selection;
      return {
        ...selection,
        subtitle: author && `by ${author}`,
      };
    },
  },
});
