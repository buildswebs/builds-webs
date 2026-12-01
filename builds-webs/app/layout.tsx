import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.buildswebs.com"),
  title: {
    default:
      "BuildsWebs | Local SEO, Google Ads and Websites for Local Businesses in India",
    template: "%s | BuildsWebs",
  },
  description:
    "BuildsWebs is a digital growth agency in Greater Noida. We help local businesses across India appear first when nearby customers search. Ask for a free audit.",
  openGraph: {
    title: "BuildsWebs | Digital growth agency",
    description:
      "We help local businesses across India get found on Google and turn searches into enquiries.",
    url: "https://www.buildswebs.com/",
    type: "website",
  },
  alternates: {
    canonical: "https://www.buildswebs.com/",
  },
  icons: {
    icon: [
      { url: "/favicon.png?v=2", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico?v=2", sizes: "any" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/favicon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.buildswebs.com/#organization",
                  name: "BuildsWebs",
                  url: "https://www.buildswebs.com/",
                  logo: "https://www.buildswebs.com/logo.png",
                  telephone: "+91-8287593102",
                  email: "buildswebssolutions@gmail.com",
                  sameAs: [
                    "https://www.linkedin.com/in/builds-webs-576548451/",
                    "https://www.instagram.com/buildswebsdotcom/"
                  ]
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://www.buildswebs.com/#localbusiness",
                  name: "BuildsWebs",
                  url: "https://www.buildswebs.com/",
                  telephone: "+91-8287593102",
                  priceRange: "₹₹",
                  image: "https://www.buildswebs.com/logo.png",
                  areaServed: [
                    { "@type": "City", name: "Greater Noida" },
                    { "@type": "City", name: "Noida" },
                    { "@type": "AdministrativeArea", name: "Delhi NCR" },
                    { "@type": "Country", name: "IN" }
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Greater Noida",
                    addressRegion: "Uttar Pradesh",
                    addressCountry: "IN",
                  },
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Digital Growth & Engineering Services",
                    itemListElement: [
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Custom Software Engineering Services",
                          url: "https://www.buildswebs.com/services/custom-software"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Local SEO & Google Business Profile Optimization",
                          url: "https://www.buildswebs.com/services/local-seo"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "High-Performance Website Development",
                          url: "https://www.buildswebs.com/services/website-design"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Google Ads Management",
                          url: "https://www.buildswebs.com/services/google-ads"
                        }
                      }
                    ]
                  }
                }
              ]
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
