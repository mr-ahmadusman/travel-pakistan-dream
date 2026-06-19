import { Link } from "@tanstack/react-router";
import type { TravelPackage } from "@/lib/packages";
import { formatPKR } from "@/lib/packages";

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  return (
    <div className="tep-card">
      <div className="tep-card-img position-relative">
        <img src={pkg.heroImage} alt={pkg.title} loading="lazy" />
        <span
          className="position-absolute top-0 end-0 m-3 tep-badge-tag"
          style={{ background: "rgba(255,255,255,0.95)" }}
        >
          {pkg.category}
        </span>
      </div>
      <div className="p-4 d-flex flex-column flex-grow-1">
        <h5 className="fw-bold mb-1" style={{ color: "var(--tep-primary)" }}>{pkg.title}</h5>
        <div className="text-muted small mb-2">
          <i className="bi bi-geo-alt me-1" />{pkg.location}
        </div>
        <p className="text-secondary small mb-3">{pkg.shortDescription}</p>
        <div className="d-flex align-items-center text-muted small gap-3 mb-3">
          <span><i className="bi bi-clock me-1" />{pkg.duration}</span>
        </div>
        <div className="mt-auto d-flex align-items-center justify-content-between">
          <div>
            <div className="text-muted small">Starting from</div>
            <div className="fw-bold fs-5" style={{ color: "var(--tep-accent)" }}>
              {formatPKR(pkg.startingPrice)}
            </div>
          </div>
          <Link
            to="/packages/$id"
            params={{ id: pkg.id }}
            className="tep-btn-primary"
            style={{ padding: "0.55rem 1.1rem", fontSize: "0.9rem" }}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}