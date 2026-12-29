const WA_URL =
  "https://wa.me/918287593102?text=Hi%2C%20I%20would%20like%20a%20free%20digital%20audit%20for%20my%20business.";
const TEL_URL = "tel:+918287593102";

interface Props {
  heading?: string;
  body?: string;
}

export default function AuditCta({
  heading = "Get a free digital audit",
  body = "Message us your business name and city on WhatsApp. We review your Google Business Profile, website and how you appear for your main searches, then send you a short written report. No commitment.",
}: Props) {
  return (
    <section
      className="hire-area"
      style={{ backgroundImage: "url('/growbiz/img/bg/hire-bg.jpg')" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 col-md-11">
            <div className="hire-content text-center">
              <div className="section-title mb-40">
                <h2 className="white-color">{heading}</h2>
                <p
                  style={{
                    color: "rgba(255,255,255,0.82)",
                    maxWidth: "680px",
                    margin: "18px auto 0",
                    fontSize: "16px",
                    lineHeight: 1.7,
                  }}
                >
                  {body}
                </p>
              </div>
              <div
                className="hire-btn"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "16px",
                }}
              >
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grb-btn"
                >
                  Get a Free Audit
                  <i className="fas fa-arrow-right" />
                </a>
                <a href={TEL_URL} className="grb-border-btn">
                  Call +91 82875 93102
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
