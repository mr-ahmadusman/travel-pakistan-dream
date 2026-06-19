import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SuccessModal } from "@/components/Toast";
import { getPackage, formatPKR, type TierOption } from "@/lib/packages";
import { useAuth } from "@/lib/auth";

interface BookSearch { tier?: TierOption["id"] }

export const Route = createFileRoute("/book/$packageId")({
  validateSearch: (s: Record<string, unknown>): BookSearch => ({
    tier: ["standard", "deluxe", "luxury"].includes(s.tier as string) ? (s.tier as TierOption["id"]) : undefined,
  }),
  head: () => ({ meta: [{ title: "Book Your Trip — Travel Explorer Pakistan" }] }),
  component: BookingPage,
});

function BookingPage() {
  const { packageId } = Route.useParams();
  const { tier: tierFromSearch } = Route.useSearch();
  const navigate = useNavigate();
  const { user, ready } = useAuth();
  const pkg = getPackage(packageId);

  const [form, setForm] = useState({
    name: "",
    email: "",
    destination: pkg?.title ?? "",
    travelers: 2,
    arrival: pkg?.startDate ?? "",
    departure: "",
    tier: (tierFromSearch ?? "standard") as TierOption["id"],
  });
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (ready && !user) {
      navigate({ to: "/login", search: { redirect: `/book/${packageId}?tier=${form.tier}` } as never });
    }
  }, [ready, user, navigate, packageId, form.tier]);

  useEffect(() => {
    if (user) setForm((f) => ({ ...f, name: f.name || user.name, email: f.email || user.email }));
  }, [user]);

  if (!pkg) {
    return (
      <div className="container py-5 text-center">
        <h2>Package not found</h2>
        <Link to="/packages" className="tep-btn-primary mt-3">Back to packages</Link>
      </div>
    );
  }

  const tier = pkg.tiers.find((t) => t.id === form.tier)!;
  const total = tier.price * form.travelers;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Future: POST to /api/bookings
    setShowSuccess(true);
  };

  return (
    <section className="tep-section">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <Reveal>
              <div className="tep-form-card">
                <h2 className="fw-bold mb-1" style={{ color: "var(--tep-primary)" }}>Complete your booking</h2>
                <p className="text-muted mb-4">Review your details and confirm. You won't be charged yet.</p>
                <form onSubmit={submit} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input className="form-control" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email</label>
                    <input type="email" className="form-control" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Destination</label>
                    <select className="form-select" value={form.destination} disabled>
                      <option>{pkg.title}</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Number of Travelers</label>
                    <input type="number" min={1} max={20} className="form-control" value={form.travelers}
                      onChange={(e) => setForm({ ...form, travelers: Math.max(1, Number(e.target.value)) })} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Arrival Date</label>
                    <input type="date" className="form-control" value={form.arrival}
                      onChange={(e) => setForm({ ...form, arrival: e.target.value })} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Departure Date</label>
                    <input type="date" className="form-control" value={form.departure}
                      onChange={(e) => setForm({ ...form, departure: e.target.value })} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Accommodation Tier</label>
                    <select className="form-select" value={form.tier}
                      onChange={(e) => setForm({ ...form, tier: e.target.value as TierOption["id"] })}>
                      {pkg.tiers.map((t) => (
                        <option key={t.id} value={t.id}>{t.name} — {formatPKR(t.price)}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 mt-4">
                    <button className="tep-btn-primary w-100 py-3" type="submit">Confirm Booking</button>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>

          <div className="col-lg-4">
            <Reveal delay={0.1}>
              <div className="tep-form-card position-sticky" style={{ top: 100 }}>
                <h5 className="fw-bold mb-3" style={{ color: "var(--tep-primary)" }}>Trip Summary</h5>
                <img src={pkg.heroImage} alt={pkg.title} className="rounded-3 mb-3" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} />
                <h6 className="fw-bold mb-1">{pkg.title}</h6>
                <div className="text-muted small mb-3"><i className="bi bi-geo-alt me-1" />{pkg.location}</div>
                <ul className="list-unstyled small d-flex flex-column gap-2">
                  <li className="d-flex justify-content-between"><span className="text-muted">Tier</span><span className="fw-semibold">{tier.name}</span></li>
                  <li className="d-flex justify-content-between"><span className="text-muted">Per person</span><span>{formatPKR(tier.price)}</span></li>
                  <li className="d-flex justify-content-between"><span className="text-muted">Travelers</span><span>{form.travelers}</span></li>
                </ul>
                <hr />
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-muted">Total</span>
                  <span className="fw-bold fs-4" style={{ color: "var(--tep-accent)" }}>{formatPKR(total)}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <SuccessModal
        open={showSuccess}
        title="Booking Confirmed! 🎉"
        message={`Thanks ${form.name.split(" ")[0] || "traveler"}! We've received your request for ${pkg.title}. Our team will be in touch within 24 hours.`}
        onClose={() => { setShowSuccess(false); navigate({ to: "/" }); }}
      />
    </section>
  );
}