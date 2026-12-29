import type { Metadata } from "next";
import Link from "next/link";
import GrowbizPageTitle from "@/components/GrowbizPageTitle";
import AuditCta from "@/components/AuditCta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "BuildsWebs offers local SEO, Google Business Profile, Google Ads, website design, WhatsApp automation, e-commerce and custom software for Indian businesses.",
  alternates: { canonical: "https://www.buildswebs.com/services" },
};

const services = [
  {
    href: "/services/local-seo",
    label: "Local SEO",
    icon: "flaticon-analytics",
    desc: "Pages and listings built around what people in your area actually search for.",
  },
  {
    href: "/services/google-business-profile",
    label: "Google Business Profile",
    icon: "flaticon-crm",
    desc: "Set up, verified and kept active, so you show in the map results.",
  },
  {
    href: "/services/google-ads",
    label: "Google Ads",
    icon: "flaticon-digital-marketing",
    desc: "Search campaigns aimed at enquiries, with a monthly spending cap that you set.",
  },
  {
    href: "/services/meta-ads",
    label: "Meta Ads",
    icon: "flaticon-consultation",
    desc: "Instagram and Facebook lead campaigns with Click-to-WhatsApp and local radius targeting.",
  },
  {
    href: "/services/website-design",
    label: "Website design",
    icon: "flaticon-idea",
    desc: "Fast, mobile-first websites designed to get a visitor to call or message you.",
  },
  {
    href: "/services/whatsapp-automation",
    label: "WhatsApp automation",
    icon: "flaticon-consultation",
    desc: "Quick replies, lead capture and follow-up on the number your customers already use.",
  },
  {
    href: "/services/ai-automation",
    label: "Workflow & AI automation",
    icon: "flaticon-delivery-box",
    desc: "Automated WhatsApp lead replies, Google Sheets & CRM updates, UPI payment reminders, and scheduled KPI reports.",
  },
  {
    href: "/services/ecommerce-development",
    label: "E-commerce development",
    icon: "flaticon-new-product",
    desc: "Online stores with payments, product management and order handling.",
  },
  {
    href: "/services/mobile-app-development",
    label: "Mobile app development",
    icon: "flaticon-creative-team",
    desc: "Android, iOS, and Progressive Web Apps for customer bookings, student portals, and field-staff operations.",
  },
  {
    href: "/services/custom-software",
    label: "Custom software",
    icon: "flaticon-web-maintenance",
    desc: "Admin panels, APIs, dashboards and internal tools built around how you work.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <GrowbizPageTitle
        title="Services"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      {/* Exact Growbiz services.html box grid */}
      <section className="service-box-area service-box-area-main pt-120 pb-80">
        <div className="container">
          <div className="row justify-content-center mb-55">
            <div className="col-lg-8 text-center">
              <div className="section-title">
                <div className="border-c-bottom">
                  <p>What We Offer</p>
                </div>
                <h2>Everything a local business needs to be found and to grow</h2>
              </div>
              <p className="mt-20">
                We combine SEO, advertising and web design with WhatsApp follow-up
                into one clear plan — so you get more enquiries, not just a website.
              </p>
            </div>
          </div>

          <div className="row">
            {services.map((s) => (
              <div className="col-lg-4 col-md-6" key={s.href}>
                <div className="service-box-single mb-40">
                  <div className="service-box-content st-1">
                    <div className="service-box-content-icon st-1">
                      <i className={s.icon} />
                    </div>
                    <div className="service-box-content-text">
                      <h4>
                        <Link href={s.href}>{s.label}</Link>
                      </h4>
                      <p>{s.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AuditCta />
    </>
  );
}
