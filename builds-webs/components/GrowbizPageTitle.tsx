import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

interface Props {
  title: string;
  crumbs: Crumb[];
}

export default function GrowbizPageTitle({ title, crumbs }: Props) {
  return (
    <section
      className="page-title-area"
      style={{ backgroundImage: "url('/growbiz/img/bg/page-title-bg.jpg')" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="page-title-content text-center">
              <div className="page-title-heading">
                <h1>{title}</h1>
              </div>
              <nav className="grb-breadcrumb" aria-label="Breadcrumb">
                <ol className="breadcrumb">
                  {crumbs.map((c, i) => {
                    const isLast = i === crumbs.length - 1;
                    return (
                      <li
                        key={i}
                        className={`breadcrumb-item${isLast ? " active" : ""}`}
                        aria-current={isLast ? "page" : undefined}
                      >
                        {c.href && !isLast ? (
                          <Link href={c.href}>{c.label}</Link>
                        ) : (
                          c.label
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
