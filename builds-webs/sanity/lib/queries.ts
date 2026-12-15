import { groq } from "next-sanity";

const PUBLISHED_FILTER = `_type == "post" && defined(slug.current) && (!defined(status) || status == "published")`;

export const POSTS_QUERY = groq`
  *[${PUBLISHED_FILTER}] | order(featured desc, publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    updatedAt,
    featured,
    excerpt,
    mainImage,
    "category": category->title,
    "categorySlug": category->slug.current,
    "author": author->name,
    "wordCount": length(pt::text(body))
  }
`;

export const POST_QUERY = groq`
  *[${PUBLISHED_FILTER} && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    updatedAt,
    excerpt,
    mainImage,
    body,
    seoTitle,
    seoDescription,
    seoKeywords,
    primaryKeyword,
    canonicalUrl,
    relatedServices,
    ctaHeading,
    ctaBody,
    references,
    tags,
    "category": category->title,
    "categorySlug": category->slug.current,
    "author": {
      "name": author->name,
      "image": author->image
    }
  }
`;

export const RELATED_POSTS_QUERY = groq`
  *[${PUBLISHED_FILTER} && slug.current != $slug]
  | order(select(category->title == $category => 1, 0) desc, publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    "category": category->title
  }
`;

export const POST_SLUGS_QUERY = groq`
  *[${PUBLISHED_FILTER}] {
    "slug": slug.current,
    publishedAt,
    updatedAt
  }
`;

export const CATEGORIES_QUERY = groq`
  *[_type == "category" && defined(title)] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description
  }
`;
