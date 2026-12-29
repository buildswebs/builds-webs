"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { estimateReadingTimeFromChars, slugifyText } from "@/lib/blogUtils";

export interface BlogListPost {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  featured?: boolean;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  category?: string;
  categorySlug?: string;
  author?: string;
  wordCount?: number;
}

interface Props {
  posts: BlogListPost[];
  categories: { title: string; slug: string }[];
  activeCategorySlug?: string;
  initialQuery?: string;
}

export default function BlogFilterGrid({
  posts,
  categories,
  activeCategorySlug,
  initialQuery = "",
}: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    activeCategorySlug || "all"
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      const q = new URLSearchParams(window.location.search).get("q");
      if (q) setQuery(q);
    }
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catSlug =
        post.categorySlug || (post.category ? slugifyText(post.category) : "");
      const matchesCat =
        selectedCategory === "all" || catSlug === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.excerpt && post.excerpt.toLowerCase().includes(q)) ||
        (post.category && post.category.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [posts, query, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    posts.forEach((p) => {
      const s = p.categorySlug || (p.category ? slugifyText(p.category) : "");
      if (s) map.set(s, (map.get(s) || 0) + 1);
    });
    return map;
  }, [posts]);

  return (
    <div className="row">
      {/* Main 8-Column Article Feed matching Growbiz blog.html */}
      <div className="col-lg-8">
        {filteredPosts.length === 0 ? (
          <div
            style={{
              padding: "40px 30px",
              background: "#f5f5f5",
              borderRadius: "6px",
              textAlign: "center",
            }}
          >
            <h3 style={{ color: "#040021", fontSize: "20px", marginBottom: "8px" }}>
              No matching articles found
            </h3>
            <p style={{ color: "#8f98a8", marginBottom: "18px" }}>
              Try clearing your search filter or selecting another category.
            </p>
            <button
              type="button"
              className="grb-btn"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
            >
              Show All Articles
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => {
            const readMins = estimateReadingTimeFromChars(post.wordCount);
            const dt = post.publishedAt ? new Date(post.publishedAt) : new Date();
            const day = String(dt.getDate()).padStart(2, "0");
            const monthYear = dt.toLocaleDateString("en-IN", {
              month: "short",
              year: "numeric",
            });

            return (
              <article key={post._id} className="blog-single mb-40 p-relative">
                <div className="blog-date">
                  <div className="blog-date-shape">
                    <img src="/growbiz/img/shape/blog-date-shape.png" alt="" />
                  </div>
                  <i className="fal fa-calendar-alt" />
                  <span>{day}</span>
                  <p>{monthYear}</p>
                </div>

                {post.imageUrl && (
                  <div className="blog-img">
                    <Link href={`/blog/${post.slug}`}>
                      <img
                        src={post.imageUrl}
                        alt={post.imageAlt || post.title}
                        style={{
                          width: "100%",
                          maxHeight: "400px",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </Link>
                  </div>
                )}

                <div className="blog-content" style={{ padding: "30px" }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "14px",
                      fontSize: "13px",
                      color: "#6639ff",
                      fontWeight: 500,
                      textTransform: "uppercase",
                      marginBottom: "12px",
                    }}
                  >
                    {post.featured && (
                      <span
                        style={{
                          background: "#ffc400",
                          color: "#040021",
                          padding: "2px 8px",
                          borderRadius: "3px",
                          fontWeight: 700,
                        }}
                      >
                        Featured
                      </span>
                    )}
                    {post.category && (
                      <span>
                        <i className="fal fa-folder" style={{ marginRight: "5px" }} />
                        {post.category}
                      </span>
                    )}
                    {post.author && (
                      <span style={{ color: "#8f98a8" }}>
                        <i className="fal fa-user" style={{ marginRight: "5px" }} />
                        {post.author}
                      </span>
                    )}
                    <span style={{ color: "#8f98a8" }}>
                      <i className="fal fa-clock" style={{ marginRight: "5px" }} />
                      {readMins} min read
                    </span>
                  </div>

                  <h2 style={{ fontSize: "24px", marginBottom: "12px", textTransform: "none" }}>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  {post.excerpt && <p>{post.excerpt}</p>}

                  <Link href={`/blog/${post.slug}`} className="read-btn">
                    Read More
                  </Link>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Right 4-Column Sidebar matching Growbiz blog.html */}
      <aside className="col-lg-4">
        <div className="blog-sidebar">
          {/* Search Widget */}
          <div
            className="mb-30"
            style={{
              background: "#f5f5f5",
              padding: "28px 24px",
              borderRadius: "4px",
            }}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ display: "flex", gap: "0" }}
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Keywords"
                aria-label="Search blog articles"
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: "48px",
                  border: "1px solid #e9e9f0",
                  background: "#ffffff",
                  padding: "0 14px",
                  fontSize: "14px",
                  color: "#040021",
                }}
              />
              <button
                type="submit"
                style={{
                  height: "48px",
                  padding: "0 18px",
                  background: "#6639ff",
                  color: "#ffffff",
                  border: 0,
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                <i className="fal fa-search" style={{ marginRight: "6px" }} />
                Search
              </button>
            </form>
          </div>

          {/* Categories Widget */}
          {categories.length > 0 && (
            <div
              className="mb-30"
              style={{
                border: "1px solid #e9e9f0",
                padding: "30px 26px",
                borderRadius: "4px",
                background: "#ffffff",
              }}
            >
              <h4
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#040021",
                  textTransform: "uppercase",
                  paddingBottom: "14px",
                  marginBottom: "18px",
                  borderBottom: "1px solid #e9e9f0",
                }}
              >
                Categories
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li style={{ borderBottom: "1px solid #f0eff5", padding: "10px 0" }}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                      background: "transparent",
                      border: 0,
                      padding: 0,
                      fontSize: "14.5px",
                      color: selectedCategory === "all" ? "#6639ff" : "#8f98a8",
                      fontWeight: selectedCategory === "all" ? 700 : 400,
                      cursor: "pointer",
                    }}
                  >
                    <span>All Articles</span>
                    <span>({String(posts.length).padStart(2, "0")})</span>
                  </button>
                </li>
                {categories.map((cat) => {
                  const count = categoryCounts.get(cat.slug) || 0;
                  const active = selectedCategory === cat.slug;
                  return (
                    <li
                      key={cat.slug}
                      style={{
                        borderBottom: "1px solid #f0eff5",
                        padding: "10px 0",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Link
                          href={`/blog/category/${cat.slug}`}
                          onClick={(e) => {
                            if (!activeCategorySlug) {
                              e.preventDefault();
                              setSelectedCategory(cat.slug);
                            }
                          }}
                          style={{
                            fontSize: "14.5px",
                            color: active ? "#6639ff" : "#8f98a8",
                            fontWeight: active ? 700 : 400,
                          }}
                        >
                          {cat.title}
                        </Link>
                        <span style={{ fontSize: "14px", color: "#8f98a8" }}>
                          ({String(count).padStart(2, "0")})
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Free Audit CTA Widget */}
          <div
            style={{
              background: "#040021",
              padding: "32px 26px",
              borderRadius: "4px",
              color: "#ffffff",
            }}
          >
            <h4
              style={{
                color: "#ffffff",
                fontSize: "20px",
                marginBottom: "12px",
                textTransform: "uppercase",
              }}
            >
              Need a Free Digital Audit?
            </h4>
            <p
              style={{
                color: "rgba(255,255,255,0.78)",
                fontSize: "14.5px",
                lineHeight: 1.65,
                marginBottom: "20px",
              }}
            >
              We review your Google Business Profile, website &amp; local rankings
              and send a short written report in 24 hours.
            </p>
            <a
              href="https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="grb-btn"
              style={{ width: "100%", justifyContent: "center" }}
            >
              Get Free Audit
              <i className="fas fa-arrow-right" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
