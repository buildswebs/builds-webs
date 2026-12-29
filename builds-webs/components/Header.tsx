"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const WA_AUDIT_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business.";

const NAV_SERVICES_MARKETING = [
  { label: "Local SEO", href: "/services/local-seo" },
  { label: "Google Business Profile", href: "/services/google-business-profile" },
  { label: "Google Ads", href: "/services/google-ads" },
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "WhatsApp Automation", href: "/services/whatsapp-automation" },
];

const NAV_SERVICES_DEV = [
  { label: "Website Design", href: "/services/website-design" },
  { label: "E-Commerce Development", href: "/services/ecommerce-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI & Workflow Automation", href: "/services/ai-automation" },
  { label: "Custom Software & CRM", href: "/services/custom-software" },
];

const NAV_SERVICES = [
  { label: "All Services", href: "/services" },
  ...NAV_SERVICES_MARKETING,
  ...NAV_SERVICES_DEV,
];

const NAV_ABOUT = [
  { label: "About Overview", href: "/about" },
  { label: "Who We Are", href: "/about/who-we-are" },
  { label: "Our Mission", href: "/about/mission" },
  { label: "Our Vision", href: "/about/vision" },
  { label: "Our Team", href: "/about/team" },
  { label: "Articles & Guides", href: "/about/articles" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const [sticky, setSticky] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setSideOpen(false);
    setSearchOpen(false);
    setOpenMobileGroup(null);
  }

  useEffect(() => {
    const onScroll = () => {
      setSticky(window.scrollY > (isHome ? 200 : 120));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSideOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sideOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sideOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    setSideOpen(false);
    if (searchQuery.trim()) {
      router.push(`/blog?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/blog");
    }
  };

  return (
    <>
      <header>
        {/* Top bar shown on homepage matching Growbiz index.html */}
        {isHome && (
          <div className="header__top d-none d-md-block">
            <div className="container">
              <div className="row d-flex align-items-center">
                <div className="col-lg-9">
                  <div className="grb__cta header-cta">
                    <ul>
                      <li>
                        <div className="cta__icon">
                          <span>
                            <i className="fas fa-phone-alt" />
                          </span>
                        </div>
                        <div className="cta__content">
                          <p>Call Us:</p>
                          <span>
                            <a href="tel:+918287593102">+91 82875 93102</a>
                          </span>
                        </div>
                      </li>
                      <li>
                        <div className="cta__icon">
                          <span>
                            <i className="fas fa-envelope" />
                          </span>
                        </div>
                        <div className="cta__content">
                          <p>Mail Us:</p>
                          <span>
                            <a href="mailto:hello@buildswebs.com">
                              hello@buildswebs.com
                            </a>
                          </span>
                        </div>
                      </li>
                      <li>
                        <div className="cta__icon">
                          <span>
                            <i className="fas fa-clock" />
                          </span>
                        </div>
                        <div className="cta__content">
                          <p>Service Hours</p>
                          <span>9:00 AM - 7:00 PM</span>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 d-none d-lg-block">
                  <div className="grb__social f-right st-1">
                    <ul>
                      <li>
                        <a
                          className="fb"
                          href="https://www.linkedin.com/in/builds-webs-576548451/"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="BuildsWebs LinkedIn"
                        >
                          <i className="fab fa-linkedin-in" />
                        </a>
                      </li>
                      <li>
                        <a
                          className="insta"
                          href="https://www.instagram.com/buildswebsdotcom/"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="BuildsWebs Instagram"
                        >
                          <i className="fab fa-instagram" />
                        </a>
                      </li>
                      <li>
                        <a
                          className="twt"
                          href={WA_AUDIT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="BuildsWebs WhatsApp"
                        >
                          <i className="fab fa-whatsapp" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Header Bar */}
        <div
          className={
            isHome
              ? `header__main header-sticky header-main-1${sticky ? " sticky" : ""}`
              : `header__main header-sticky bw-header-inner${sticky ? " sticky" : ""}`
          }
        >
          <div className="container">
            <div className={isHome ? "row" : "row align-items-center"}>
              <div className="col-xl-2 col-lg-3 col-8">
                <div className="logo">
                  {isHome && (
                    <div className="logo-bg-1">
                      <img src="/growbiz/img/shape/logo-bg-1.png" alt="" />
                    </div>
                  )}
                  <Link
                    className={isHome ? "logo-text-white" : undefined}
                    href="/"
                    aria-label="BuildsWebs Home"
                  >
                    <img
                      src="/logo.png"
                      alt="BuildsWebs"
                      className={`bw-logo-img${isHome ? "" : " bw-logo-white"}`}
                    />
                  </Link>
                  {isHome && (
                    <Link
                      className="logo-text-black"
                      href="/"
                      aria-label="BuildsWebs Home"
                    >
                      <img
                        src="/logo.png"
                        alt="BuildsWebs"
                        className="bw-logo-img"
                      />
                    </Link>
                  )}
                </div>
              </div>

              <div className="col-xl-10 col-lg-9 col-4">
                <div className="header__menu-area f-right">
                  {isHome && (
                    <div className="menu-bg-1">
                      <img src="/growbiz/img/shape/menu-bg-1.png" alt="" />
                    </div>
                  )}
                  <div className={isHome ? "main-menu main-menu-1" : "main-menu"}>
                    <nav id="mobile-menu" aria-label="Primary Navigation">
                      <ul>
                        <li>
                          <Link href="/">Home</Link>
                        </li>
                        <li className="menu-item-has-children bw-dd-about">
                          <Link href="/about">About</Link>
                          <ul className="sub-menu bw-sub-compact">
                            {NAV_ABOUT.map((item) => (
                              <li key={item.href}>
                                <Link href={item.href}>{item.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                        <li className="menu-item-has-children bw-dd-services">
                          <Link href="/services">Services</Link>
                          <div className="sub-menu bw-mega-menu" role="menu">
                            <div className="bw-mega-grid">
                              <div className="bw-mega-col">
                                <span className="bw-mega-heading">SEO &amp; Marketing</span>
                                <ul>
                                  {NAV_SERVICES_MARKETING.map((item) => (
                                    <li key={item.href}>
                                      <Link href={item.href}>{item.label}</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="bw-mega-col">
                                <span className="bw-mega-heading">Web &amp; Automation</span>
                                <ul>
                                  {NAV_SERVICES_DEV.map((item) => (
                                    <li key={item.href}>
                                      <Link href={item.href}>{item.label}</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                            <Link href="/services" className="bw-mega-footer">
                              <span>View All Services</span>
                              <i className="fas fa-arrow-right" aria-hidden="true" />
                            </Link>
                          </div>
                        </li>
                        <li>
                          <Link href="/projects">Projects</Link>
                        </li>
                        <li>
                          <Link href="/blog">Blog</Link>
                        </li>
                        <li>
                          <Link href="/contact">Contact</Link>
                        </li>
                      </ul>
                    </nav>
                  </div>

                  <div className="header__search">
                    <a
                      className="search-btn nav-search search-trigger d-none d-sm-inline-block"
                      href="#search"
                      aria-label="Search site"
                      onClick={(e) => {
                        e.preventDefault();
                        setSearchOpen(true);
                      }}
                    >
                      <i className="fal fa-search" />
                    </a>
                    <a
                      className="side-toggle d-lg-none"
                      href="#menu"
                      aria-label="Open navigation menu"
                      onClick={(e) => {
                        e.preventDefault();
                        setSideOpen(true);
                      }}
                    >
                      <i className="fal fa-bars" />
                    </a>
                  </div>

                  <div className="header__btn d-none d-xl-inline-block">
                    <a
                      href={WA_AUDIT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grb-btn"
                    >
                      Free Audit
                      <i className="fas fa-arrow-right" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Side Toggle Drawer (Mobile & Tablet) matching Growbiz */}
      <div className="fix">
        <div className={`side-info${sideOpen ? " info-open" : ""}`}>
          <div className="side-info-content">
            <div className="offset-widget offset-logo mb-30 pb-20">
              <div className="row align-items-center">
                <div className="col-9">
                  <Link href="/" onClick={() => setSideOpen(false)}>
                    <img
                      src="/logo.png"
                      alt="BuildsWebs"
                      className="bw-logo-img bw-logo-white"
                    />
                  </Link>
                </div>
                <div className="col-3 text-end">
                  <button
                    type="button"
                    className="side-info-close"
                    aria-label="Close navigation menu"
                    onClick={() => setSideOpen(false)}
                  >
                    <i className="fal fa-times" />
                  </button>
                </div>
              </div>
            </div>

            <nav className="bw-mobile-nav mb-30" aria-label="Mobile Navigation">
              <ul>
                <li>
                  <Link href="/" onClick={() => setSideOpen(false)}>
                    Home
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileGroup(openMobileGroup === "about" ? null : "about")
                    }
                  >
                    <span>About</span>
                    <i className={openMobileGroup === "about" ? "fal fa-minus" : "fal fa-plus"} />
                  </button>
                  {openMobileGroup === "about" && (
                    <ul className="bw-mobile-sub">
                      {NAV_ABOUT.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} onClick={() => setSideOpen(false)}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileGroup(openMobileGroup === "services" ? null : "services")
                    }
                  >
                    <span>Services</span>
                    <i className={openMobileGroup === "services" ? "fal fa-minus" : "fal fa-plus"} />
                  </button>
                  {openMobileGroup === "services" && (
                    <ul className="bw-mobile-sub">
                      {NAV_SERVICES.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} onClick={() => setSideOpen(false)}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
                <li>
                  <Link href="/projects" onClick={() => setSideOpen(false)}>
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/blog" onClick={() => setSideOpen(false)}>
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" onClick={() => setSideOpen(false)}>
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/free-audit" onClick={() => setSideOpen(false)}>
                    Free Audit
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="offset-widget offset_searchbar mb-30">
              <form onSubmit={handleSearchSubmit}>
                <div className="offset_search_content">
                  <input
                    type="search"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit" className="offset_search_button" aria-label="Search">
                    <i className="fal fa-search" />
                  </button>
                </div>
              </form>
            </div>

            <div className="contact-infos mt-30 mb-30">
              <div className="contact-list mb-30">
                <h4>Contact Info</h4>
                <a href="/contact" onClick={() => setSideOpen(false)}>
                  <i className="fal fa-map-marker-alt" />
                  <span>Knowledge Park III, Greater Noida, UP 201306</span>
                </a>
                <a href="tel:+918287593102">
                  <i className="fal fa-phone" />
                  <span>+91 82875 93102</span>
                </a>
                <a href="mailto:hello@buildswebs.com">
                  <i className="far fa-envelope" />
                  <span>hello@buildswebs.com</span>
                </a>
              </div>
              <div className="grb__social footer-social offset-social">
                <ul>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/builds-webs-576548451/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <i className="fab fa-linkedin-in" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/buildswebsdotcom/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <i className="fab fa-instagram" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={WA_AUDIT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                    >
                      <i className="fab fa-whatsapp" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`offcanvas-overlay${sideOpen ? " overlay-open" : ""}`}
        onClick={() => setSideOpen(false)}
      />

      {/* Fullscreen Search Overlay matching Growbiz */}
      <div
        className={`search-wrap${searchOpen ? " bw-search-open" : ""}`}
        onClick={() => setSearchOpen(false)}
      >
        <div className="search-inner">
          <i
            className="fal fa-times search-close"
            id="search-close"
            onClick={() => setSearchOpen(false)}
            role="button"
            tabIndex={0}
            aria-label="Close search"
          />
          <div className="search-cell">
            <form onSubmit={handleSearchSubmit} onClick={(e) => e.stopPropagation()}>
              <div className="search-field-holder">
                <input
                  type="search"
                  className="main-search-input"
                  placeholder="Search Your Keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus={searchOpen}
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
