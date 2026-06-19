import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SuccessModal } from "@/components/Toast";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Travel Explorer Pakistan" },
      { name: "description", content: "Get in touch to plan your next trip across Pakistan." },
      { property: "og:title", content: "Contact — Travel Explorer Pakistan" },
      { property: "og:description", content: "Reach out to plan your custom trip." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="tep-page-banner">
        <div className="container">
          <div className="tep-badge-tag mb-3" style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>Say Hello</div>
          <h1>Get in Touch</h1>
          <p className="opacity-90 mt-2 mb-0">Have a question or a custom trip in mind? We reply within 24 hours.</p>
        </div>
      </section>
      <section className="tep-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <Reveal>
                <h3 className="fw-bold" style={{ color: "var(--tep-primary)" }}>Reach us directly</h3>
                <ul className="list-unstyled mt-4 d-flex flex-column gap-3">
                  <li><i className="bi bi-geo-alt me-2" style={{ color: "var(--tep-accent)" }} />Blue Area, Islamabad, Pakistan</li>
                  <li><i className="bi bi-telephone me-2" style={{ color: "var(--tep-accent)" }} />+92 300 1234567</li>
                  <li><i className="bi bi-envelope me-2" style={{ color: "var(--tep-accent)" }} />hello@travelexplorer.pk</li>
                  <li><i className="bi bi-clock me-2" style={{ color: "var(--tep-accent)" }} />Mon–Sat, 9am–7pm PKT</li>
                </ul>
              </Reveal>
            </div>
            <div className="col-lg-7">
              <Reveal delay={0.1}>
                <form
                  className="tep-form-card"
                  onSubmit={(e) => { e.preventDefault(); setOpen(true); setForm({ name: "", email: "", message: "" }); }}
                >
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Name</label>
                      <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email</label>
                      <input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Message</label>
                      <textarea className="form-control" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                    </div>
                    <div className="col-12">
                      <button className="tep-btn-primary">Send Message</button>
                    </div>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      <SuccessModal open={open} onClose={() => setOpen(false)} title="Message Sent!" message="Thanks for reaching out — we'll get back to you within 24 hours." />
    </>
  );
}