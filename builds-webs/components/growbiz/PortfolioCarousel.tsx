import Link from "next/link";
import type { ClientProject } from "@/data/clients";

function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function PortfolioCarousel({
  clients,
}: {
  clients: ClientProject[];
}) {
  return (
    <section className="portfolio-area">
      <div className="container">
        <div className="row align-items-center counter-head">
          <div className="col-lg-6 col-md-7">
            <div className="portfolio-left">
              <div className="section-title mb-55">
                <div className="border-left">
                  <p>Portfolio</p>
                </div>
                <h2>Explore Some Recent Projects</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-5">
            <div className="portfolio-right mb-30 text-md-end">
              <Link href="/projects" className="grb-border-btn st-1">
                All Projects
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {clients.map((client) => {
            const host = getDisplayHost(client.websiteUrl);
            return (
              <div
                key={client.id}
                className={clients.length <= 2 ? "col-lg-6 col-md-6" : "col-lg-4 col-md-6"}
              >
                <div className="single-portfolio mb-30">
                  <div className="portfolio-img">
                    <a
                      href={client.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${client.businessName}`}
                    >
                      <img
                        src={client.desktopScreenshot}
                        alt={client.altText}
                        style={{
                          width: "100%",
                          aspectRatio: "16 / 10",
                          objectFit: "cover",
                          objectPosition: "top center",
                          display: "block",
                        }}
                      />
                    </a>
                  </div>
                  <div className="portfolio-content">
                    <h5>
                      <a
                        href={client.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {client.businessName}
                      </a>
                    </h5>
                    <span>
                      {client.industry} · {host}
                    </span>
                    <a
                      className="p-link"
                      href={client.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${client.businessName}`}
                    >
                      <i className="fal fa-external-link-alt" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
