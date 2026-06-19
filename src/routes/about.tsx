import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Travel Explorer Pakistan" },
      { name: "description", content: "We are a small team of obsessive travelers crafting unforgettable trips across Pakistan's northern areas." },
      { property: "og:title", content: "About — Travel Explorer Pakistan" },
      { property: "og:description", content: "Meet the team behind Travel Explorer Pakistan." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="tep-page-banner">
        <div className="container">
          <div className="tep-badge-tag mb-3" style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>Our Story</div>
          <h1>About Travel Explorer Pakistan</h1>
        </div>
      </section>
      <section className="tep-section">
        <div className="container" style={{ maxWidth: 820 }}>
          <Reveal>
            <p className="fs-5 text-secondary">
              We started in 2018 with a single jeep, a satellite phone, and an obsession with Pakistan's north.
              Today we run hand-crafted trips across Skardu, Hunza, Neelum, Swat, Fairy Meadows, and beyond —
              with verified guides, comfortable stays, and itineraries that respect both the land and the locals.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="row g-4 mt-3">
              {[
                { n: "2000+", l: "Happy travelers" },
                { n: "120+", l: "Curated trips run" },
                { n: "15", l: "Verified local guides" },
                { n: "4.9★", l: "Average rating" },
              ].map((s) => (
                <div className="col-6 col-md-3 text-center" key={s.l}>
                  <div className="fw-bold" style={{ color: "var(--tep-accent)", fontSize: "2rem" }}>{s.n}</div>
                  <div className="text-muted small">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="text-center mt-5">
              <Link to="/packages" className="tep-btn-primary">Browse Packages</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}