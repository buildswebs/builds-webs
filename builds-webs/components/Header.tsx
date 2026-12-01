"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  // Desktop dropdown states
  const [seoOpen, setSeoOpen] = useState(false);
  const [webDevOpen, setWebDevOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  // Mobile menu & accordion states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSeoOpen, setMobileSeoOpen] = useState(false);
  const [mobileWebDevOpen, setMobileWebDevOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const seoRef = useRef<HTMLLIElement>(null);
  const webDevRef = useRef<HTMLLIElement>(null);
  const aboutRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on outside click or Escape
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (seoRef.current && !seoRef.current.contains(e.target as Node)) {
        setSeoOpen(false);
      }
      if (webDevRef.current && !webDevRef.current.contains(e.target as Node)) {
        setWebDevOpen(false);
      }
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSeoOpen(false);
        setWebDevOpen(false);
        setAboutOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  // Close on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSeoOpen(false);
    setWebDevOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeAll = () => {
    setSeoOpen(false);
    setWebDevOpen(false);
    setAboutOpen(false);
    setMobileMenuOpen(false);
  };

  const headerClass = [
    styles.header,
    isHome
      ? isScrolled || mobileMenuOpen
        ? styles.headerScrolled
        : styles.headerTransparent
      : styles.headerSolid,
  ].join(" ");

  return (
    <header className={headerClass}>
      <div className={styles.inner}>
        {/* Brand Logo */}
        <Link href="/" className={styles.brand} aria-label="BuildsWebs Home" onClick={closeAll}>
          <Image
            src="/logo.svg"
            alt="BuildsWebs"
            width={130}
            height={34}
            priority
            className={styles.brandImg}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Primary Navigation">
          {/* 1. SEO & Marketing Dropdown */}
          <li
            className={`${styles.navItem} ${seoOpen ? styles.navItemOpen : ""}`}
            ref={seoRef}
          >
            <button
              type="button"
              className={styles.navBtn}
              aria-expanded={seoOpen}
              onClick={(e) => {
                e.stopPropagation();
                setSeoOpen((o) => !o);
                setWebDevOpen(false);
                setAboutOpen(false);
              }}
            >
              SEO &amp; Marketing
              <svg
                className={styles.chevron}
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>

            {seoOpen && (
              <div className={styles.dropdown} role="menu" style={{ width: "340px" }}>
                <p className={styles.ddCategory}>Search &amp; Demand Growth</p>
                <Link href="/services/local-seo" className={styles.ddItem} onClick={closeAll}>
                  <strong>Local SEO</strong>
                  <span>Show up first when nearby customers search</span>
                </Link>
                <Link href="/services/google-ads" className={styles.ddItem} onClick={closeAll}>
                  <strong>Google Ads</strong>
                  <span>High-intent search campaigns for enquiries</span>
                </Link>
                <Link href="/services/google-ads" className={styles.ddItem} onClick={closeAll}>
                  <strong>Meta Ads</strong>
                  <span>Targeted Instagram &amp; Facebook lead funnels</span>
                </Link>
                <Link href="/services/whatsapp-automation" className={styles.ddItem} onClick={closeAll}>
                  <strong>WhatsApp Marketing</strong>
                  <span>Automated replies, broadcasts &amp; CRM follow-up</span>
                </Link>
                <Link href="/services/google-business-profile" className={styles.ddItem} onClick={closeAll}>
                  <strong>Google Business Profile</strong>
                  <span>Dominate the Google Map 3-pack &amp; reviews</span>
                </Link>
              </div>
            )}
          </li>

          {/* 2. Web Development Dropdown */}
          <li
            className={`${styles.navItem} ${webDevOpen ? styles.navItemOpen : ""}`}
            ref={webDevRef}
          >
            <button
              type="button"
              className={styles.navBtn}
              aria-expanded={webDevOpen}
              onClick={(e) => {
                e.stopPropagation();
                setWebDevOpen((o) => !o);
                setSeoOpen(false);
                setAboutOpen(false);
              }}
            >
              Web Development
              <svg
                className={styles.chevron}
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>

            {webDevOpen && (
              <div className={`${styles.dropdown} ${styles.dropdownWebDev}`} role="menu">
                {/* Left Column: Core Web Offerings */}
                <div className={styles.ddCol}>
                  <p className={styles.ddCategory}>Core Web Solutions</p>
                  <Link href="/services/website-design" className={styles.ddItem} onClick={closeAll}>
                    <strong>UI/UX Design</strong>
                    <span>Wireframing, prototypes &amp; conversion interfaces</span>
                  </Link>
                  <Link href="/services/ecommerce-development" className={styles.ddItem} onClick={closeAll}>
                    <strong>Ecommerce</strong>
                    <span>High-speed stores, checkout funnels &amp; payments</span>
                  </Link>
                  <Link href="/services/website-design" className={styles.ddItem} onClick={closeAll}>
                    <strong>Landing Page</strong>
                    <span>Conversion-engineered pages built for ad clicks</span>
                  </Link>
                  <Link href="/services/custom-software" className={styles.ddItem} onClick={closeAll}>
                    <strong>Admin Dashboard</strong>
                    <span>Internal tools, staff management &amp; control centers</span>
                  </Link>
                  <Link href="/services/custom-software" className={styles.ddItem} onClick={closeAll}>
                    <strong>CRM</strong>
                    <span>Custom lead tracking, pipeline &amp; customer sync</span>
                  </Link>
                </div>

                {/* Right Column: Custom Web Apps & Features */}
                <div className={styles.ddCol}>
                  <p className={styles.ddCategory}>Bespoke Engineering</p>
                  <div className={styles.customAppBox}>
                    <Link
                      href="/services/custom-software"
                      className={styles.ddItem}
                      onClick={closeAll}
                      style={{ padding: "4px 0" }}
                    >
                      <strong style={{ fontSize: "14px", color: "var(--primary)" }}>
                        Custom Web Apps →
                      </strong>
                      <span>Bespoke systems built around how your business works</span>
                    </Link>

                    <div className={styles.featureList}>
                      <div className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        Full-Stack Web App Engineering
                      </div>
                      <div className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        Microservices &amp; Backend Architecture
                      </div>
                      <div className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        Cloud-Native SaaS Platforms
                      </div>
                      <div className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        Enterprise App Security &amp; Auth (RBAC)
                      </div>
                      <div className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        Internal Tools &amp; Operations Portals
                      </div>
                      <div className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        Cross-Platform Hybrid PWAs
                      </div>
                      <div className={styles.featureItem}>
                        <span className={styles.featureDot} />
                        Headless REST &amp; GraphQL APIs
                      </div>
                    </div>
                  </div>
                </div>

                <Link href="/services/custom-software" className={styles.ddFooterLink} onClick={closeAll}>
                  Explore full Custom Software Architecture →
                </Link>
              </div>
            )}
          </li>

          <Link href="/projects" className={styles.navLink} onClick={closeAll}>
            Our Projects
          </Link>

          {/* About Us Dropdown */}
          <li
            className={`${styles.navItem} ${aboutOpen ? styles.navItemOpen : ""}`}
            ref={aboutRef}
          >
            <button
              type="button"
              className={styles.navBtn}
              aria-expanded={aboutOpen}
              onClick={(e) => {
                e.stopPropagation();
                setAboutOpen((o) => !o);
                setSeoOpen(false);
                setWebDevOpen(false);
              }}
            >
              About
              <svg
                className={styles.chevron}
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>

            {aboutOpen && (
              <div className={styles.dropdown} role="menu">
                <p className={styles.ddCategory}>Company</p>
                <Link href="/about/who-we-are" className={styles.ddItem} onClick={closeAll}>
                  <strong>Who We Are</strong>
                  <span>Our story &amp; philosophy</span>
                </Link>
                <Link href="/about/mission" className={styles.ddItem} onClick={closeAll}>
                  <strong>Our Mission</strong>
                  <span>Driving ROI for Indian businesses</span>
                </Link>
                <Link href="/about/team" className={styles.ddItem} onClick={closeAll}>
                  <strong>Our Team</strong>
                  <span>The people who build your growth</span>
                </Link>
                <Link href="/about/articles" className={styles.ddItem} onClick={closeAll}>
                  <strong>Articles</strong>
                  <span>Strategic guides and playbooks</span>
                </Link>
                <Link href="/about" className={styles.ddFooterLink} onClick={closeAll}>
                  See full overview →
                </Link>
              </div>
            )}
          </li>

          <Link href="/blog" className={styles.navLink} onClick={closeAll}>
            Blog
          </Link>
        </nav>

        {/* Header Right Actions */}
        <div className={styles.actions}>
          <Link href="/contact" className={styles.contactSales} onClick={closeAll}>
            Contact Us
          </Link>

          {/* Desktop CTA Button */}
          <a
            href="https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtnDesktop}
          >
            Get a free audit
          </a>

          {/* Mobile Sleek Pill CTA Button */}
          <a
            href="https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtnMobile}
            aria-label="Free Audit on WhatsApp"
          >
            Free Audit
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className={`${styles.mobileToggle} ${mobileMenuOpen ? styles.mobileToggleActive : ""}`}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((o) => !o)}
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu} data-lenis-prevent>
          <div className={styles.mobileMenuContent}>
            {/* Top Navigation Links */}
            <div className={styles.mobileNavSection}>
              <Link href="/" className={styles.mobileNavLink} onClick={closeAll}>
                <span>Home</span>
                <span className={styles.mobileNavArrow}>→</span>
              </Link>

              {/* 1. SEO & Marketing Accordion */}
              <div className={styles.mobileAccordion}>
                <button
                  type="button"
                  className={`${styles.mobileAccordionHeader} ${mobileSeoOpen ? styles.mobileAccordionHeaderOpen : ""}`}
                  onClick={() => setMobileSeoOpen((o) => !o)}
                  aria-expanded={mobileSeoOpen}
                >
                  <span className={styles.mobileAccordionTitle}>
                    SEO &amp; Marketing
                  </span>
                  <svg
                    className={`${styles.mobileChevron} ${mobileSeoOpen ? styles.mobileChevronOpen : ""}`}
                    width="14"
                    height="14"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </button>

                {mobileSeoOpen && (
                  <div className={styles.mobileSubLinks}>
                    <Link href="/services/local-seo" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Local SEO</strong>
                        <p>Dominate local maps and Google searches</p>
                      </div>
                    </Link>
                    <Link href="/services/google-ads" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Google Ads</strong>
                        <p>High-ROI search campaigns</p>
                      </div>
                    </Link>
                    <Link href="/services/google-ads" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Meta Ads</strong>
                        <p>Instagram &amp; Facebook leads</p>
                      </div>
                    </Link>
                    <Link href="/services/whatsapp-automation" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>WhatsApp Marketing</strong>
                        <p>Instant automated follow-ups</p>
                      </div>
                    </Link>
                    <Link href="/services/google-business-profile" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Google Business Profile</strong>
                        <p>Top 3 map ranking &amp; reviews</p>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              {/* 2. Web Development Accordion */}
              <div className={styles.mobileAccordion}>
                <button
                  type="button"
                  className={`${styles.mobileAccordionHeader} ${mobileWebDevOpen ? styles.mobileAccordionHeaderOpen : ""}`}
                  onClick={() => setMobileWebDevOpen((o) => !o)}
                  aria-expanded={mobileWebDevOpen}
                >
                  <span className={styles.mobileAccordionTitle}>
                    Web Development
                  </span>
                  <svg
                    className={`${styles.mobileChevron} ${mobileWebDevOpen ? styles.mobileChevronOpen : ""}`}
                    width="14"
                    height="14"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </button>

                {mobileWebDevOpen && (
                  <div className={styles.mobileSubLinks}>
                    <Link href="/services/website-design" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>UI/UX Design</strong>
                        <p>Modern conversion interfaces</p>
                      </div>
                    </Link>
                    <Link href="/services/ecommerce-development" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Ecommerce Store</strong>
                        <p>Fast checkouts &amp; payment gateway</p>
                      </div>
                    </Link>
                    <Link href="/services/website-design" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Landing Pages</strong>
                        <p>High-speed pages for ad campaigns</p>
                      </div>
                    </Link>
                    <Link href="/services/custom-software" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Admin Dashboard &amp; CRM</strong>
                        <p>Staff portals &amp; pipeline management</p>
                      </div>
                    </Link>
                    <Link href="/services/custom-software" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong style={{ color: "var(--primary)" }}>Custom Web Apps →</strong>
                        <p>Full-stack bespoke web platforms</p>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              {/* Our Projects Link */}
              <Link href="/projects" className={styles.mobileNavLink} onClick={closeAll}>
                <span>Our Projects</span>
                <span className={styles.mobileNavArrow}>→</span>
              </Link>

              {/* 3. About Accordion */}
              <div className={styles.mobileAccordion}>
                <button
                  type="button"
                  className={`${styles.mobileAccordionHeader} ${mobileAboutOpen ? styles.mobileAccordionHeaderOpen : ""}`}
                  onClick={() => setMobileAboutOpen((o) => !o)}
                  aria-expanded={mobileAboutOpen}
                >
                  <span className={styles.mobileAccordionTitle}>
                    About
                  </span>
                  <svg
                    className={`${styles.mobileChevron} ${mobileAboutOpen ? styles.mobileChevronOpen : ""}`}
                    width="14"
                    height="14"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </button>

                {mobileAboutOpen && (
                  <div className={styles.mobileSubLinks}>
                    <Link href="/about/who-we-are" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Who We Are</strong>
                        <p>Our origin story &amp; methodology</p>
                      </div>
                    </Link>
                    <Link href="/about/mission" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Our Mission</strong>
                        <p>Measurable ROI for businesses</p>
                      </div>
                    </Link>
                    <Link href="/about/team" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Our Team</strong>
                        <p>Engineers and growth strategists</p>
                      </div>
                    </Link>
                    <Link href="/about/articles" onClick={closeAll}>
                      <span className={styles.subLinkDot} />
                      <div>
                        <strong>Articles</strong>
                        <p>Playbooks and strategic guides</p>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              {/* Blog Link */}
              <Link href="/blog" className={styles.mobileNavLink} onClick={closeAll}>
                <span>Blog</span>
                <span className={styles.mobileNavArrow}>→</span>
              </Link>

              {/* Contact Us Link */}
              <Link href="/contact" className={styles.mobileNavLink} onClick={closeAll}>
                <span>Contact Us</span>
                <span className={styles.mobileNavArrow}>→</span>
              </Link>
            </div>

            {/* Mobile Drawer Footer Actions & Info */}
            <div className={styles.mobileMenuFooter}>
              <a
                href="https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileCtaBtn}
                onClick={closeAll}
              >
                <span>Get a free audit on WhatsApp</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <div className={styles.mobileContactBox}>
                <a href="tel:+918287593102" className={styles.mobileContactRow}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 82875 93102</span>
                </a>
                <p className={styles.mobileLocation}>
                  Greater Noida, Delhi NCR · Pan India
                </p>
              </div>

              {/* Social links */}
              <div className={styles.mobileSocials}>
                <a
                  href="https://www.linkedin.com/in/builds-webs-576548451/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileSocialPill}
                  aria-label="BuildsWebs LinkedIn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/buildswebsdotcom/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileSocialPill}
                  aria-label="BuildsWebs Instagram"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
