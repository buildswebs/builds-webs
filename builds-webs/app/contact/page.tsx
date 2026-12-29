import type { Metadata } from "next";
import GrowbizPageTitle from "@/components/GrowbizPageTitle";
import AuditCta from "@/components/AuditCta";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | BuildsWebs – Digital Growth, SEO & Web Engineering",
  description:
    "Get in touch with BuildsWebs. Call +91 82875 93102, message on WhatsApp, or send a project inquiry. Based in Greater Noida, serving businesses across Delhi NCR and India.",
  alternates: { canonical: "https://www.buildswebs.com/contact" },
};

const PHONE_NUMBER = "+91 82875 93102";
const PHONE_TEL = "tel:+918287593102";
const WHATSAPP_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20BuildsWebs.";
const EMAIL_ADDRESS = "hello@buildswebs.com";
const EMAIL_MAILTO = "mailto:hello@buildswebs.com";
const ADDRESS_TEXT =
  "Plot No. 10, Knowledge Park III, Greater Noida, Uttar Pradesh 201306, India";

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact BuildsWebs",
    url: "https://www.buildswebs.com/contact",
    description:
      "Contact BuildsWebs for local SEO, Google Ads, website design, and custom software engineering.",
    mainEntity: {
      "@type": "Organization",
      name: "BuildsWebs",
      url: "https://www.buildswebs.com",
      telephone: "+91-8287593102",
      email: "hello@buildswebs.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 10, Knowledge Park III",
        addressLocality: "Greater Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201306",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <GrowbizPageTitle
        title="Contact Us"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      {/* Exact Growbiz contact.html 2-column area */}
      <div className="contact-area pt-120 pb-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-40">
              <div className="contact-address">
                <div className="contact-heading">
                  <h4>Direct Contact Us</h4>
                </div>
                <ul className="contact-address-list">
                  <li>
                    <div className="contact-list-icon">
                      <i className="fas fa-phone-alt" />
                    </div>
                    <div className="contact-list-text">
                      <span>
                        <a href={PHONE_TEL}>{PHONE_NUMBER}</a>
                      </span>
                      <span>Mon – Sat: 9:00 AM – 7:00 PM IST</span>
                    </div>
                  </li>
                  <li>
                    <div className="contact-list-icon st-3">
                      <i className="fas fa-envelope" />
                    </div>
                    <div className="contact-list-text">
                      <span>
                        <a href={EMAIL_MAILTO}>{EMAIL_ADDRESS}</a>
                      </span>
                      <span>Send your project brief or RFP</span>
                    </div>
                  </li>
                  <li>
                    <div className="contact-list-icon">
                      <i className="fab fa-whatsapp" />
                    </div>
                    <div className="contact-list-text">
                      <span>
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp: {PHONE_NUMBER}
                        </a>
                      </span>
                      <span>Instant reply for free audits</span>
                    </div>
                  </li>
                  <li>
                    <div className="contact-list-icon st-3">
                      <i className="fas fa-map-marker-alt" />
                    </div>
                    <div className="contact-list-text">
                      <span>{ADDRESS_TEXT}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Google Map matching Growbiz contact.html */}
      <div className="contact-map-area">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14030.83515403273!2d77.49121659999999!3d28.4623727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc1e028b12363%3A0x7d0eaef39b233a76!2sKnowledge%20Park%20III%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201306!5e0!3m2!1sen!2sin!4v1716500000000!5m2!1sen!2sin"
          title="BuildsWebs Office Location - Greater Noida, Delhi NCR"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <AuditCta />
    </>
  );
}
