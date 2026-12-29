"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { ClientProject } from "@/data/clients";

interface Props {
  clients: ClientProject[];
}

function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ClientBrowserShowcase({ clients }: Props) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = useMemo(() => {
    const set = new Set<string>();
    clients.forEach((c) => {
      if (c.industry) set.add(c.industry);
      c.servicesDelivered.forEach((s) => set.add(s));
    });
    return ["All", ...Array.from(set)];
  }, [clients]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients.filter((c) => {
      const matchesFilter =
        activeFilter === "All" ||
        c.industry === activeFilter ||
        c.servicesDelivered.includes(activeFilter);
      const matchesSearch =
        !q ||
        c.businessName.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.servicesDelivered.some((s) => s.toLowerCase().includes(q));
      return matchesFilter && matchesSearch;
    });
  }, [clients, search, activeFilter]);

  const colClass = filtered.length <= 2 ? "col-lg-6 col-md-6" : "col-lg-4 col-sm-6";

  return (
    <>
      {/* Search Bar matching Growbiz portfolio.html */}
      <div className="search-area p-search-area pt-120 pb-40">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="portfolio-search">
                <form
                  className="portfolio-search-form"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="text"
                    placeholder="Search Projects (e.g. Fitness, Crop Science, Website)..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search client projects"
                  />
                  <button type="submit" className="portfolio-search-btn">
                    <i className="fal fa-search" />
                    Search
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Buttons & Portfolio Grid matching Growbiz portfolio.html */}
      <section className="portfolio-main pb-90">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="button-group portfolio-button portfolio-main-buttons mb-40">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={activeFilter === f ? "active" : undefined}
                    onClick={() => setActiveFilter(f)}
                  >
                    {f === "All" ? "All Projects" : f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="row">
              <div className="col-12">
                <div
                  style={{
                    padding: "48px 32px",
                    border: "1px dashed #e0dfec",
                    borderRadius: "6px",
                    background: "#fafafa",
                    textAlign: "center",
                    maxWidth: "680px",
                    margin: "0 auto",
                  }}
                >
                  <h3 style={{ color: "#040021", fontSize: "20px", marginBottom: "10px" }}>
                    {clients.length === 0
                      ? "Client website previews are being prepared"
                      : "No matching projects found"}
                  </h3>
                  <p style={{ color: "#8f98a8", marginBottom: "22px" }}>
                    {clients.length === 0
                      ? "We only publish verified client websites with real screenshots and permission."
                      : "Try clearing your search or selecting another filter."}
                  </p>
                  {clients.length === 0 ? (
                    <Link href="/free-audit" className="grb-btn">
                      Request a Free Audit
                      <i className="fas fa-arrow-right" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="grb-btn"
                      onClick={() => {
                        setSearch("");
                        setActiveFilter("All");
                      }}
                    >
                      Show All Projects
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="row portfolio-main-items">
              {filtered.map((client) => {
                const host = getDisplayHost(client.websiteUrl);
                return (
                  <div key={client.id} className={colClass}>
                    <article className="portfolio-item mb-40">
                      {/* Browser Chrome Frame */}
                      <div
                        style={{
                          border: "1px solid #e9e9f0",
                          borderRadius: "6px",
                          overflow: "hidden",
                          background: "#ffffff",
                          boxShadow: "0 10px 30px rgba(4,0,33,0.06)",
                        }}
                      >
                        <div
                          aria-hidden="true"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            padding: "10px 14px",
                            background: "#f5f5f5",
                            borderBottom: "1px solid #e9e9f0",
                          }}
                        >
                          <div style={{ display: "flex", gap: "6px" }}>
                            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#ff5f57" }} />
                            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#febc2e" }} />
                            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#28c840" }} />
                          </div>
                          <div
                            style={{
                              flex: 1,
                              minWidth: 0,
                              background: "#ffffff",
                              border: "1px solid #e9e9f0",
                              borderRadius: "4px",
                              padding: "3px 10px",
                              fontSize: "12px",
                              color: "#8f98a8",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {host}
                          </div>
                        </div>

                        <div className="portfolio-item-img p-relative">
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
                          {client.websiteUrl && (
                            <div className="portfolio-hover-contnet">
                              <div className="portfolio-hover-inner text-center">
                                <a
                                  className="p-h-icon pm-s"
                                  href={client.websiteUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <i className="fas fa-external-link-alt" />
                                  Visit Website
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="project-meta" style={{ alignItems: "flex-start", gap: "12px" }}>
                        <div className="project-name">
                          <h5 style={{ marginBottom: "4px", color: "#040021" }}>
                            {client.websiteUrl ? (
                              <a
                                href={client.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {client.businessName}
                              </a>
                            ) : (
                              client.businessName
                            )}
                          </h5>
                          <p
                            style={{
                              fontSize: "13.5px",
                              color: "#8f98a8",
                              margin: "0 0 8px",
                            }}
                          >
                            {client.industry} · {client.location}
                          </p>
                          {client.servicesDelivered.length > 0 && (
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                              {client.servicesDelivered.map((svc) => (
                                <span
                                  key={svc}
                                  style={{
                                    fontSize: "11.5px",
                                    fontWeight: 500,
                                    color: "#6639ff",
                                    background: "#efeaff",
                                    padding: "3px 10px",
                                    borderRadius: "3px",
                                  }}
                                >
                                  {svc}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        {client.websiteUrl && (
                          <a
                            href={client.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "#6639ff",
                              fontSize: "13px",
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                              marginTop: "2px",
                            }}
                          >
                            {host} <i className="fal fa-external-link-alt" />
                          </a>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
