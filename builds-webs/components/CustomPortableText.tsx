import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "next-sanity";
import Image from "next/image";
import Link from "next/link";
import { urlForImage } from "@/sanity/lib/image";
import { slugifyText } from "@/lib/blogUtils";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const imgUrl = urlForImage(value)?.width(900).url();
      if (!imgUrl) {
        return null;
      }
      return (
        <figure style={{ margin: "36px 0" }}>
          <Image
            src={imgUrl}
            alt={value.alt || "Blog image"}
            width={900}
            height={500}
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "8px",
              border: "1px solid var(--border)",
            }}
          />
          {value.alt && (
            <figcaption
              style={{
                fontSize: "13.5px",
                color: "var(--muted-foreground, #605466)",
                marginTop: "10px",
                textAlign: "center",
              }}
            >
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children, value }) => {
      const text = Array.isArray(value?.children)
        ? value.children
            .map((c) => (typeof (c as { text?: string }).text === "string" ? (c as { text: string }).text : ""))
            .join("")
        : "";
      const id = text ? slugifyText(text) : undefined;
      return (
        <h2
          id={id}
          style={{
            fontSize: "clamp(24px, 3vw, 32px)",
            marginTop: "48px",
            marginBottom: "16px",
            lineHeight: "1.25",
            color: "var(--foreground, #111111)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            scrollMarginTop: "96px",
          }}
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }) => (
      <h3
        style={{
          fontSize: "clamp(20px, 2.2vw, 24px)",
          marginTop: "36px",
          marginBottom: "14px",
          lineHeight: "1.35",
          color: "var(--foreground, #111111)",
          fontWeight: 700,
          letterSpacing: "-0.01em",
        }}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        style={{
          fontSize: "18px",
          marginTop: "28px",
          marginBottom: "12px",
          lineHeight: "1.4",
          color: "var(--foreground, #111111)",
          fontWeight: 700,
        }}
      >
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p
        style={{
          fontSize: "17px",
          lineHeight: "1.8",
          marginBottom: "20px",
          color: "var(--foreground, #111111)",
        }}
      >
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote
        style={{
          borderLeft: "4px solid var(--primary, #9400D3)",
          background: "var(--muted, #F3EAF4)",
          padding: "18px 24px",
          margin: "32px 0",
          borderRadius: "0 8px 8px 0",
          fontStyle: "italic",
          color: "var(--foreground, #111111)",
          fontSize: "17.5px",
          lineHeight: "1.75",
        }}
      >
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const rel = !value?.href?.startsWith("/")
        ? "noreferrer noopener"
        : undefined;
      const target = !value?.href?.startsWith("/") ? "_blank" : undefined;
      return (
        <Link
          href={value?.href || "#"}
          rel={rel}
          target={target}
          style={{
            color: "var(--primary, #9400D3)",
            textDecoration: "underline",
            textUnderlineOffset: "3px",
            fontWeight: 600,
            transition: "opacity 0.15s ease",
          }}
        >
          {children}
        </Link>
      );
    },
    strong: ({ children }) => (
      <strong style={{ color: "var(--foreground, #111111)", fontWeight: 700 }}>
        {children}
      </strong>
    ),
    em: ({ children }) => (
      <em style={{ fontStyle: "italic", color: "inherit" }}>{children}</em>
    ),
    code: ({ children }) => (
      <code
        style={{
          fontFamily: "var(--font-mono)",
          background: "rgba(148, 0, 211, 0.08)",
          color: "var(--primary, #9400D3)",
          padding: "3px 7px",
          borderRadius: "4px",
          fontSize: "0.88em",
          fontWeight: 600,
        }}
      >
        {children}
      </code>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul
        style={{
          margin: "18px 0 26px 24px",
          lineHeight: "1.8",
          color: "var(--foreground, #111111)",
          listStyleType: "disc",
        }}
      >
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol
        style={{
          margin: "18px 0 26px 24px",
          lineHeight: "1.8",
          color: "var(--foreground, #111111)",
          listStyleType: "decimal",
        }}
      >
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li
        style={{
          marginBottom: "10px",
          color: "var(--foreground, #111111)",
          fontSize: "17px",
          lineHeight: "1.75",
        }}
      >
        {children}
      </li>
    ),
    number: ({ children }) => (
      <li
        style={{
          marginBottom: "10px",
          color: "var(--foreground, #111111)",
          fontSize: "17px",
          lineHeight: "1.75",
        }}
      >
        {children}
      </li>
    ),
  },
};

export default function CustomPortableText({
  value,
}: {
  value: PortableTextBlock[];
}) {
  return <PortableText value={value} components={components} />;
}
