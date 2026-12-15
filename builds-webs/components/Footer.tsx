import Link from "next/link";
import Image from "next/image";
import FooterNewsletter from "./FooterNewsletter";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        {/* ── Top Section: Brand & Newsletter ── */}
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <Link href="/" className={styles.brandLink} aria-label="BuildsWebs Home">
              <Image
                src="/logo.svg"
                alt="BuildsWebs"
                width={170}
                height={42}
                priority
                className={styles.brandLogo}
              />
            </Link>
            <p className={styles.tagline}>
              Performance-engineered digital growth, local SEO dominance &amp; bespoke web systems.
            </p>
            <p className={styles.companyName}>
              BuildsWebs Solutions Private Limited · Greater Noida, Delhi NCR
            </p>

            {/* Social Icons Row */}
            <div className={styles.socialRow}>
              <a
                href="https://www.linkedin.com/in/builds-webs-576548451/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={styles.socialBtn}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/buildswebsdotcom/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={styles.socialBtn}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://wa.me/918287593102"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={styles.socialBtn}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.newsletterCol}>
            <FooterNewsletter />
          </div>
        </div>

        {/* ── Middle Section: Organized Link Grid ── */}
        <div className={styles.linkGrid}>
          {/* Col 1: SEO & Marketing */}
          <div className={styles.col}>
            <p className={styles.colHeading}>SEO &amp; Marketing</p>
            <ul className={styles.linkList}>
              <li>
                <Link href="/services/local-seo">Local SEO</Link>
              </li>
              <li>
                <Link href="/services/google-business-profile">Google Business Profile</Link>
              </li>
              <li>
                <Link href="/services/google-ads">Google Ads</Link>
              </li>
              <li>
                <Link href="/services/meta-ads">Meta Ads</Link>
              </li>
              <li>
                <Link href="/services/whatsapp-automation">WhatsApp Marketing</Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Web Engineering */}
          <div className={styles.col}>
            <p className={styles.colHeading}>Web Development</p>
            <ul className={styles.linkList}>
              <li>
                <Link href="/services/website-design">UI/UX Design</Link>
              </li>
              <li>
                <Link href="/services/ecommerce-development">Ecommerce Platforms</Link>
              </li>
              <li>
                <Link href="/services/website-design">Landing Pages</Link>
              </li>
              <li>
                <Link href="/services/custom-software">Admin Dashboard</Link>
              </li>
              <li>
                <Link href="/services/custom-software">CRM Systems</Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development">Mobile App Development</Link>
              </li>
              <li>
                <Link href="/services/ai-automation">AI &amp; Workflow Automation</Link>
              </li>
              <li>
                <Link href="/services/custom-software" className={styles.highlightLink}>
                  Custom Web Apps →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className={styles.col}>
            <p className={styles.colHeading}>Company</p>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/about/who-we-are">Who We Are</Link>
              </li>
              <li>
                <Link href="/about/mission">Our Mission</Link>
              </li>
              <li>
                <Link href="/about/team">Our Team</Link>
              </li>
              <li>
                <Link href="/projects">Our Projects</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Resources */}
          <div className={styles.col}>
            <p className={styles.colHeading}>Resources</p>
            <ul className={styles.linkList}>
              <li>
                <Link href="/blog">Blog &amp; Articles</Link>
              </li>
              <li>
                <Link href="/free-audit">Free Growth Audit</Link>
              </li>
              <li>
                <Link href="/contact">Office Location &amp; Map</Link>
              </li>
              <li>
                <Link href="/about/articles">Strategy Playbooks</Link>
              </li>
              <li>
                <Link href="/services">All Services Directory</Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Compliance & Contact */}
          <div className={styles.col}>
            <p className={styles.colHeading}>Compliance &amp; Trust</p>
            <ul className={styles.linkList}>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
              <li>
                <a href="tel:+918287593102">+91 82875 93102</a>
              </li>
              <li>
                <a href="mailto:hello@buildswebs.com">hello@buildswebs.com</a>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Use</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom Section: Giant Logo Watermark + Copyright ── */}
        <div className={styles.bottomSection}>
          {/* Giant semi-transparent brand watermark sitting in background */}
          <div className={styles.giantWatermark} aria-hidden="true">
            BuildsWebs
          </div>

          <div className={styles.bottomContent}>
            <p className={styles.copyright}>
              &copy; {currentYear} BuildsWebs Solutions Private Limited. All rights reserved.
            </p>

            <div className={styles.bottomLinks}>
              <Link href="/privacy">Privacy Policy</Link>
              <span className={styles.dotSeparator}>•</span>
              <Link href="/terms">Terms of Use</Link>
              <span className={styles.dotSeparator}>•</span>
              <Link href="/contact">Contact Us</Link>
              <span className={styles.dotSeparator}>•</span>
              <a href="#top" className={styles.backToTop}>
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
