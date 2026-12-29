import type { Metadata } from "next";
import GrowbizPageTitle from "@/components/GrowbizPageTitle";
import AuditCta from "@/components/AuditCta";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for BuildsWebs – how we collect, use and protect your personal data under India's DPDPA 2023.",
  alternates: { canonical: "https://www.buildswebs.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <GrowbizPageTitle
        title="Privacy policy"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="legal">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10 col-12">
              <div className="legal-card">
                <p className="legal-updated">Last updated: 24 October 2026</p>

                <h2>Who we are</h2>
                <p>
                  BuildsWebs (&quot;we&quot;, &quot;us&quot;) is a digital agency
                  based in Greater Noida, Uttar Pradesh, India. You can reach us
                  at{" "}
                  <a href="mailto:hello@buildswebs.com">hello@buildswebs.com</a>{" "}
                  or on WhatsApp at{" "}
                  <a
                    href="https://wa.me/918287593102"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91 82875 93102
                  </a>
                  .
                </p>

                <h2>What we collect</h2>
                <p>
                  This website does not have an account system or a contact form.
                  We receive personal information only when you contact us, for
                  example by WhatsApp, phone or email. This can include your
                  name, phone number, email address, business name, city and
                  anything you choose to tell us about your business.
                </p>
                <p>
                  Our hosting provider may keep standard server logs, such as IP
                  address and browser type, for security and reliability. If we
                  add analytics or advertising tools to this site, we will list
                  them here.
                </p>

                <h2>How we use it</h2>
                <ul>
                  <li>To reply to your enquiry and prepare your free audit.</li>
                  <li>To provide and manage services you ask us for.</li>
                  <li>To send invoices and keep records we are required to keep.</li>
                </ul>
                <p>We do not sell your personal information.</p>

                <h2>Who we share it with</h2>
                <p>
                  We share information only with service providers we need to run
                  our work, such as WhatsApp, Google, our hosting provider and
                  payment or accounting tools, and where the law requires it.
                  These providers handle data under their own policies.
                </p>

                <h2>How long we keep it</h2>
                <p>
                  We keep enquiry details for as long as needed to respond to you
                  and to meet legal and accounting requirements, and then delete
                  them.
                </p>

                <h2>Your rights</h2>
                <p>
                  Under India&apos;s Digital Personal Data Protection Act, 2023,
                  you may ask us to give you a summary of the personal data we
                  hold about you, correct it, or erase it. Write to{" "}
                  <a href="mailto:hello@buildswebs.com">hello@buildswebs.com</a>{" "}
                  and we will respond within a reasonable time.
                </p>

                <h2>Changes</h2>
                <p>
                  We may update this policy. The date at the top shows when it
                  last changed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AuditCta />
    </>
  );
}
