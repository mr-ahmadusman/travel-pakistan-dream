import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { HeroSlider } from "@/components/HeroSlider";
import { PackageCard } from "@/components/PackageCard";
import { Reveal } from "@/components/Reveal";
import { featuredByCategory } from "@/lib/packages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Travel Explorer Pakistan — Explore Hidden Paradise" },
      { name: "description", content: "Curated travel packages to Skardu, Hunza, Neelum and Swat. Family, friends, and honeymoon trips across Pakistan." },
      { property: "og:title", content: "Travel Explorer Pakistan" },
      { property: "og:description", content: "Curated travel packages across Pakistan's most beautiful valleys." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = featuredByCategory();
  const features = [
    { icon: "bi-building", title: "Best Hotels", text: "Hand-picked stays from cozy guesthouses to 5★ resorts." },
    { icon: "bi-person-badge", title: "Verified Guides", text: "Licensed local guides who know every trail and story." },
    { icon: "bi-cash-coin", title: "Affordable Pricing", text: "Transparent pricing with tiered options for every budget." },
    { icon: "bi-headset", title: "24/7 Support", text: "We're a call away — before, during, and after your trip." },
  ];

  return (
    <>
      <HeroSlider />

      {/* Featured Packages */}
      <section className="tep-section">
        <div className="container">
          <Reveal>
            <div className="text-center mb-5">
              <div className="tep-badge-tag mb-2">Featured Trips</div>
              <h2 className="tep-section-title">Pick Your Perfect Escape</h2>
              <p className="tep-section-sub mt-2">Three signature journeys, one unforgettable country.</p>
            </div>
          </Reveal>
          <div className="row g-4">
            {(["Family", "Friends", "Honeymoon"] as const).map((cat, idx) => (
              <div className="col-md-6 col-lg-4" key={cat}>
                <Reveal delay={idx * 0.1}>
                  <PackageCard pkg={featured[cat]} />
                </Reveal>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/packages" className="tep-btn-outline">View All Packages <i className="bi bi-arrow-right ms-1" /></Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="tep-section" style={{ background: "#fff" }}>
        <div className="container">
          <Reveal>
            <div className="text-center mb-5">
              <div className="tep-badge-tag mb-2">Why Us</div>
              <h2 className="tep-section-title">Travel That Feels Personal</h2>
            </div>
          </Reveal>
          <div className="row g-4">
            {features.map((f, i) => (
              <div className="col-md-6 col-lg-3" key={f.title}>
                <Reveal delay={i * 0.08}>
                  <div className="p-4 h-100">
                    <div className="tep-feature-icon"><i className={`bi ${f.icon}`} /></div>
                    <h5 className="fw-bold" style={{ color: "var(--tep-primary)" }}>{f.title}</h5>
                    <p className="text-muted mb-0">{f.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tep-section pt-0">
        <div className="container">
          <Reveal>
            <div className="tep-cta-banner">
              <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
                Ready for your next adventure?
              </h2>
              <p className="opacity-90 mb-4">Let's plan the trip you'll talk about for years.</p>
              <Link to="/packages" className="tep-btn-accent">Browse Packages</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
