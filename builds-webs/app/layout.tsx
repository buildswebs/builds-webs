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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap"
        />
        <link rel="stylesheet" href="/growbiz/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/growbiz/css/animate.min.css" />
        <link rel="stylesheet" href="/growbiz/css/custom-animation.css" />
        <link rel="stylesheet" href="/growbiz/css/fontawesome-all.min.css" />
        <link rel="stylesheet" href="/growbiz/css/flaticon.css" />
        <link rel="stylesheet" href="/growbiz/css/main.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://www.buildswebs.com/#website",
                  url: "https://www.buildswebs.com/",
                  name: "BuildsWebs",
                  description:
                    "Digital growth, local SEO, Google Ads, WhatsApp automation, and custom web engineering agency in Greater Noida serving businesses across India.",
                  publisher: {
                    "@id": "https://www.buildswebs.com/#organization"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://www.buildswebs.com/#organization",
                  name: "BuildsWebs",
                  url: "https://www.buildswebs.com/",
                  logo: "https://www.buildswebs.com/logo.png",
                  description:
                    "BuildsWebs is a digital growth and web engineering agency in Greater Noida, India helping local businesses rank on Google Search and Maps and convert searches into enquiries.",
                  telephone: "+91-8287593102",
                  email: "buildswebssolutions@gmail.com",
                  knowsAbout: [
                    "Local SEO",
                    "Google Business Profile Optimization",
                    "Google Maps Ranking",
                    "Google Ads Management",
                    "Meta Ads Management",
                    "WhatsApp Business Automation",
                    "Workflow and AI Automation",
                    "Website Design and Development",
                    "E-commerce Development",
                    "Mobile App Development",
                    "Custom Software Engineering"
                  ],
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
                  description:
                    "Digital growth agency in Greater Noida offering Local SEO, Google Business Profile optimization, Google Ads, WhatsApp automation, fast websites, and custom software across India.",
                  telephone: "+91-8287593102",
                  priceRange: "₹₹",
                  image: "https://www.buildswebs.com/logo.png",
                  areaServed: [
                    { "@type": "Country", name: "India" },
                    { "@type": "City", name: "Greater Noida" },
                    { "@type": "City", name: "Noida" },
                    { "@type": "AdministrativeArea", name: "Delhi NCR" }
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
                          name: "Local SEO & Google Business Profile Optimization",
                          url: "https://www.buildswebs.com/services/local-seo"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Google Business Profile & Maps Ranking",
                          url: "https://www.buildswebs.com/services/google-business-profile"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Google Ads Management",
                          url: "https://www.buildswebs.com/services/google-ads"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Meta Ads (Instagram & Facebook) Management",
                          url: "https://www.buildswebs.com/services/meta-ads"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "WhatsApp Business Automation",
                          url: "https://www.buildswebs.com/services/whatsapp-automation"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Workflow & AI Automation (WhatsApp Lead Replies, CRM Sync & Automated Reporting)",
                          url: "https://www.buildswebs.com/services/ai-automation"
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
                          name: "E-commerce Store Development",
                          url: "https://www.buildswebs.com/services/ecommerce-development"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Mobile App Development (Android, iOS & PWAs)",
                          url: "https://www.buildswebs.com/services/mobile-app-development"
                        }
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Custom Software Engineering Services",
                          url: "https://www.buildswebs.com/services/custom-software"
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
