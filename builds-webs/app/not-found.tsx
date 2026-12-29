import Link from "next/link";
import GrowbizPageTitle from "@/components/GrowbizPageTitle";

export default function NotFound() {
  return (
    <>
      <GrowbizPageTitle
        title="Page Not Found"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "404" },
        ]}
      />
      <section className="pt-120 pb-120 text-center">
        <div className="container">
          <h2
            style={{
              fontSize: "clamp(72px, 12vw, 140px)",
              fontWeight: 900,
              color: "#6639ff",
              lineHeight: 1,
              marginBottom: "18px",
            }}
          >
            404
          </h2>
          <h3 style={{ color: "#040021", fontSize: "28px", marginBottom: "14px" }}>
            Oops! That page could not be found
          </h3>
          <p style={{ color: "#8f98a8", maxWidth: "520px", margin: "0 auto 30px" }}>
            The page you are looking for may have been moved or does not exist.
            Head back home or explore our digital growth services.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link href="/" className="grb-btn">
              Back to Home
              <i className="fas fa-arrow-right" />
            </Link>
            <Link href="/services" className="grb-border-btn st-1">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
