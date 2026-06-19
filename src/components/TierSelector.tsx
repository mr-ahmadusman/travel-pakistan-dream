import type { TierOption } from "@/lib/packages";
import { formatPKR } from "@/lib/packages";

export function TierSelector({
  tiers,
  selectedId,
  onSelect,
}: {
  tiers: TierOption[];
  selectedId: TierOption["id"];
  onSelect: (id: TierOption["id"]) => void;
}) {
  return (
    <div className="row g-3">
      {tiers.map((t) => {
        const selected = t.id === selectedId;
        return (
          <div className="col-md-4" key={t.id}>
            <button
              type="button"
              onClick={() => onSelect(t.id)}
              className={`tep-tier-card w-100 text-start ${selected ? "selected" : ""}`}
            >
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h6 className="fw-bold mb-0" style={{ color: "var(--tep-primary)" }}>{t.name}</h6>
                {selected && <i className="bi bi-check-circle-fill" style={{ color: "var(--tep-accent)" }} />}
              </div>
              <div className="small fw-semibold text-dark mb-1">{t.hotel}</div>
              <p className="small text-muted mb-2">{t.description}</p>
              <div className="fw-bold" style={{ color: "var(--tep-accent)" }}>{formatPKR(t.price)}</div>
            </button>
          </div>
        );
      })}
    </div>
  );
}