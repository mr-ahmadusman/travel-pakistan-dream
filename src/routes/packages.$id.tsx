import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { TierSelector } from "@/components/TierSelector";
import { Reveal } from "@/components/Reveal";
import { getPackage, formatPKR, type TierOption } from "@/lib/packages";
import { getStoredUser } from "@/lib/auth";

export const Route = createFileRoute("/packages/$id")({
  component: PackageDetailPage,
  notFoundComponent: () => (
    <div className="container py-5 text-center">
      <h2>Package not found</h2>
      <Link to="/packages" className="tep-btn-primary mt-3">Back to packages</Link>
    </div>
  ),
});

function PackageDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const pkg = getPackage(id);
  const [mainImg, setMainImg] = useState(pkg?.gallery[0] ?? "");
  const [tier, setTier] = useState<TierOption["id"]>("standard");

  if (!pkg) {
    return (
      <div className="container py-5 text-center">
        <h2>Package not found</h2>
        <Link to="/packages" className="tep-btn-primary mt-3">Back to packages</Link>
      </div>
    );
  }

  const selectedTier = pkg.tiers.find((t) => t.id === tier)!;

  const handleBook = () => {
    const user = getStoredUser();
    if (!user) {
      navigate({
        to: "/login",
        search: { redirect: `/book/${pkg.id}?tier=${tier}` } as never,
      });
      return;
    }
    navigate({ to: "/book/$packageId", params: { packageId: pkg.id }, search: { tier } as never });
  };

  return (
    <>
      <section className="py-4" style={{ background: "#fff" }}>
        <div className="container">
          <nav className="small text-muted mb-3">
            <Link to="/" className="text-decoration-none text-muted">Home</Link> /{" "}
            <Link to="/packages" className="text-decoration-none text-muted">Packages</Link> /{" "}
            <span style={{ color: "var(--tep-primary)" }}>{pkg.title}</span>
          </nav>

          <div className="row g-4">
            <div className="col-lg-7">
              <Reveal>
                <div className="rounded-4 overflow-hidden" style={{ aspectRatio: "16/10" }}>
                  <img src={mainImg} alt={pkg.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div className="d-flex gap-2 mt-3 overflow-auto">
                  {pkg.gallery.map((g) => (
                    <button
                      key={g}
                      onClick={() => setMainImg(g)}
                      className="border-0 p-0 rounded-3 overflow-hidden flex-shrink-0"
                      style={{
                        width: 96, height: 72,
                        outline: mainImg === g ? "3px solid var(--tep-accent)" : "none",
                      }}
                    >
                      <img src={g} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </button>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="col-lg-5">
              <Reveal delay={0.1}>
                <span className="tep-badge-tag">{pkg.category}</span>
                <h1 className="fw-bold mt-2" style={{ color: "var(--tep-primary)", fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
                  {pkg.title}
                </h1>
                <div className="text-muted mb-3"><i className="bi bi-geo-alt me-1" />{pkg.location}</div>
                <p className="text-secondary">{pkg.description}</p>

                <div className="row g-2 mt-3">
                  <div className="col-6">
                    <div className="border rounded-3 p-3">
                      <div className="small text-muted">Duration</div>
                      <div className="fw-bold"><i className="bi bi-clock me-1" />{pkg.duration}</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="border rounded-3 p-3">
                      <div className="small text-muted">Start Date</div>
                      <div className="fw-bold"><i className="bi bi-calendar-event me-1" />{new Date(pkg.startDate).toLocaleDateString()}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="tep-section">
        <div className="container">
          <Reveal>
            <h3 className="fw-bold mb-1" style={{ color: "var(--tep-primary)" }}>Choose Your Accommodation</h3>
            <p className="text-muted mb-4">Pick a tier — your total updates automatically.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <TierSelector tiers={pkg.tiers} selectedId={tier} onSelect={setTier} />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="d-flex flex-wrap justify-content-between align-items-center mt-5 p-4 rounded-4"
                 style={{ background: "#fff", boxShadow: "0 10px 40px rgba(15,23,42,0.06)" }}>
              <div>
                <div className="text-muted small">Total per person ({selectedTier.name})</div>
                <div className="fw-bold" style={{ fontSize: "1.8rem", color: "var(--tep-accent)" }}>
                  {formatPKR(selectedTier.price)}
                </div>
              </div>
              <button onClick={handleBook} className="tep-btn-primary d-none d-md-inline-flex">
                Book Now <i className="bi bi-arrow-right ms-2" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="tep-floating-book">
        <button onClick={handleBook} className="tep-btn-primary w-100 py-3" style={{ fontSize: "1rem" }}>
          Book Now — {formatPKR(selectedTier.price)}
        </button>
      </div>
    </>
  );
}