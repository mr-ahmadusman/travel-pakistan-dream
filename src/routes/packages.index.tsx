import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PackageCard } from "@/components/PackageCard";
import { Reveal } from "@/components/Reveal";
import { packages, type PackageCategory } from "@/lib/packages";

export const Route = createFileRoute("/packages/")({
  head: () => ({
    meta: [
      { title: "All Packages — Travel Explorer Pakistan" },
      { name: "description", content: "Browse all family, friends, and honeymoon travel packages across Pakistan's northern areas." },
      { property: "og:title", content: "All Packages — Travel Explorer Pakistan" },
      { property: "og:description", content: "Browse all curated travel packages across Pakistan." },
    ],
  }),
  component: PackagesPage,
});

type Filter = "All" | PackageCategory;
const FILTERS: Filter[] = ["All", "Family", "Friends", "Honeymoon"];
const PAGE_SIZE = 6;

function PackagesPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => (filter === "All" ? packages : packages.filter((p) => p.category === filter)),
    [filter],
  );

  const shown = filtered.slice(0, visible);

  return (
    <>
      <section className="tep-page-banner">
        <div className="container">
          <div className="tep-badge-tag mb-3" style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>
            Discover
          </div>
          <h1>All Travel Packages</h1>
          <p className="opacity-90 mt-2 mb-0">From quick weekend escapes to two-week expeditions.</p>
        </div>
      </section>

      <section className="tep-section">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => { setFilter(f); setVisible(PAGE_SIZE); }}
                className={`tep-filter-btn ${filter === f ? "active" : ""}`}
              >
                {f}
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="text-center text-muted py-5">No packages match this filter yet.</p>
          ) : (
            <div className="row g-4">
              {shown.map((pkg, i) => (
                <div className="col-md-6 col-lg-4" key={pkg.id}>
                  <Reveal delay={(i % 3) * 0.08}>
                    <PackageCard pkg={pkg} />
                  </Reveal>
                </div>
              ))}
            </div>
          )}

          {visible < filtered.length && (
            <div className="text-center mt-5">
              <button onClick={() => setVisible((v) => v + PAGE_SIZE)} className="tep-btn-primary">
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}