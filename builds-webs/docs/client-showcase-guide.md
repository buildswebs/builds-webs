# Client Screenshot Capture & Adding Clients Guide

## 1. Capturing 1440px Desktop & Full-Page WebP Screenshots
When adding a genuine client website to `data/clients.ts`, capture clean `1440px` screenshots (no browser chrome) and convert them to WebP in `public/images/portfolio/`:

- Desktop viewport (`1440×900`): `public/images/portfolio/<client-slug>-desktop.webp`
- Optional full-page scroll screenshot (`1440px` wide): `public/images/portfolio/<client-slug>-full.webp`

## 2. Adding the Client to `data/clients.ts`
Add an entry to `CLIENT_PROJECTS` in [data/clients.ts](file:///mnt/storage/buildswebs/builds-webs/data/clients.ts) with `businessName`, `industry`, `location`, `websiteUrl`, `desktopScreenshot`, optional `fullPageScreenshot`, `servicesDelivered`, `altText`, `featured`, and `displayOrder`.
