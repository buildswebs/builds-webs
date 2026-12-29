export interface ClientProject {
  id: string;
  businessName: string;
  industry: string;
  location: string;
  websiteUrl: string;
  desktopScreenshot: string;
  fullPageScreenshot?: string;
  mobileScreenshot?: string;
  servicesDelivered: string[];
  altText: string;
  featured: boolean;
  displayOrder: number;
}

/**
 * Centralized verified client websites for the /projects showcase.
 * Add genuine client entries below once website screenshots (1440px WebP in
 * public/images/portfolio/) and client permissions are ready.
 *
 * Example:
 * {
 *   id: "client-slug",
 *   businessName: "Client Business Name",
 *   industry: "Healthcare",
 *   location: "Greater Noida, India",
 *   websiteUrl: "https://example.com",
 *   desktopScreenshot: "/images/portfolio/client-slug-desktop.webp",
 *   fullPageScreenshot: "/images/portfolio/client-slug-full.webp",
 *   servicesDelivered: ["Website Design", "Local SEO"],
 *   altText: "Homepage design of Client Business Name built by BuildsWebs",
 *   featured: true,
 *   displayOrder: 1,
 * }
 */

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: "eriezon-crop-sciences",
    businessName: "Eriezon Crop Science India Pvt. Ltd.",
    industry: "Agrochemicals & Crop Protection",
    location: "Greater Noida & Pune, India",
    websiteUrl: "https://www.eriezon.in/",
    desktopScreenshot: "/images/portfolio/eriezon-crop-sciences-desktop.webp",
    servicesDelivered: ["Website Design", "Web Development"],
    altText: "Homepage design of Eriezon Crop Science India Pvt. Ltd. built by BuildsWebs",
    featured: true,
    displayOrder: 1,
  },
  {
    id: "studiofit-india",
    businessName: "Studio FIT India",
    industry: "Fitness & Wellness",
    location: "Greater Noida, India",
    websiteUrl: "https://studiofitindia.com/",
    desktopScreenshot: "/images/portfolio/studiofit-india-desktop.webp",
    servicesDelivered: ["Website Design", "Web Development"],
    altText: "Homepage design of Studio FIT India built by BuildsWebs",
    featured: true,
    displayOrder: 2,
  },
];

export function getSortedClientProjects(): ClientProject[] {
  return [...CLIENT_PROJECTS].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.displayOrder - b.displayOrder;
  });
}
