import Link from "next/link";
import FooterNewsletter from "./FooterNewsletter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      {/* Newsletter Strip matching Growbiz index.html */}
      <div className="newsletter-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="newsletter-text mb-30">
                <h4>Subscribe Us For Newsletter</h4>
                <p>
                  Get high-ROI local SEO tactics, conversion audits &amp; digital
                  engineering insights from BuildsWebs.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <FooterNewsletter />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navy Footer matching Growbiz */}
      <section className="footer-area pt-80 pb-40">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="footer-widget mb-40">
                <div className="question-area">
                  <div className="question-icon">
                    <i className="flaticon-support" />
                  </div>
                  <div className="question-text">
                    <p>Have a question? Call us</p>
                    <span>
                      <a href="tel:+918287593102">+91 82875 93102</a>
                    </span>
                  </div>
                </div>
                <div className="footer-address">
                  <h5>Contact Info</h5>
                  <p>
                    Plot No. 10, Knowledge Park III, Greater Noida, Uttar Pradesh
                    201306, India
                  </p>
                  <p style={{ marginTop: "6px" }}>
                    <a href="mailto:hello@buildswebs.com" style={{ color: "#8f98a8" }}>
                      hello@buildswebs.com
                    </a>
                  </p>
                </div>
                <div className="grb__social footer-social">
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
                        href="https://wa.me/918287593102"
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

            <div className="col-lg-3 col-md-6">
              <div className="footer-widget mb-40 cat-m">
                <div className="footer-widget-title">
                  <h4>Our Services</h4>
                </div>
                <ul className="footer-list">
                  <li>
                    <Link href="/services/local-seo">Local SEO</Link>
                  </li>
                  <li>
                    <Link href="/services/google-business-profile">Google Business Profile</Link>
                  </li>
                  <li>
                    <Link href="/services/google-ads">Google &amp; Meta Ads</Link>
                  </li>
                  <li>
                    <Link href="/services/website-design">Website Design</Link>
                  </li>
                  <li>
                    <Link href="/services/ecommerce-development">E-commerce Development</Link>
                  </li>
                  <li>
                    <Link href="/services/custom-software">Custom Software &amp; CRM</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="footer-widget mb-40">
                <div className="footer-widget-title">
                  <h4>About Company</h4>
                </div>
                <ul className="footer-list">
                  <li>
                    <Link href="/about">About Company</Link>
                  </li>
                  <li>
                    <Link href="/about/who-we-are">Who We Are</Link>
                  </li>
                  <li>
                    <Link href="/about/mission">Mission &amp; Vision</Link>
                  </li>
                  <li>
                    <Link href="/projects">Our Projects</Link>
                  </li>
                  <li>
                    <Link href="/blog">Blog &amp; Guides</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact Us</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <div className="footer-widget mb-40 srv-m">
                <div className="footer-widget-title">
                  <h4>Service Schedule</h4>
                </div>
                <ul className="worktime-list">
                  <li>
                    <h5>Monday - Saturday</h5>
                    <span>9:00 AM - 7:00 PM IST</span>
                  </li>
                  <li>
                    <h5>Free Audit Turnaround</h5>
                    <span>Within 24 Hours</span>
                  </li>
                  <li>
                    <h5>
                      Sunday : <span>Closed</span>
                    </h5>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Copyright Bar with signature angled purple tab */}
      <div className="copyright-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-3 d-none d-lg-block">
              <div className="copyright-logo logo-shape">
                <Link href="/" aria-label="BuildsWebs Home">
                  <img
                    src="/logo.png"
                    alt="BuildsWebs"
                    className="bw-logo-img bw-logo-white"
                    style={{ margin: "0 auto" }}
                  />
                </Link>
              </div>
            </div>
            <div className="col-lg-5 col-md-6">
              <div className="copyright-text">
                <p>
                  &copy; {currentYear} BuildsWebs Solutions Private Limited. All Rights Reserved.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <ul className="copyright-list f-right">
                <li>
                  <Link href="/terms">Terms of Use</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
