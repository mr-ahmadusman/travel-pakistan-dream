import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { setStoredUser } from "@/lib/auth";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Register — Travel Explorer Pakistan" }, { name: "description", content: "Create an account to book curated travel packages." }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setStoredUser({ name: form.name, email: form.email, phone: form.phone });
    navigate({ to: "/" });
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <section className="tep-section">
      <div className="container" style={{ maxWidth: 540 }}>
        <Reveal>
          <div className="tep-form-card">
            <h2 className="fw-bold mb-1" style={{ color: "var(--tep-primary)" }}>Create your account</h2>
            <p className="text-muted mb-4">Join us and start planning unforgettable trips.</p>
            <form onSubmit={submit} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold">Full Name</label>
                <input className="form-control" value={form.name} onChange={set("name")} required />
              </div>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Email</label>
                  <input type="email" className="form-control" value={form.email} onChange={set("email")} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Phone</label>
                  <input type="tel" className="form-control" value={form.phone} onChange={set("phone")} required />
                </div>
              </div>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Password</label>
                  <input type="password" className="form-control" value={form.password} onChange={set("password")} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Confirm Password</label>
                  <input type="password" className="form-control" value={form.confirm} onChange={set("confirm")} required />
                </div>
              </div>
              {error && <div className="text-danger small">{error}</div>}
              <button className="tep-btn-primary mt-2">Create Account</button>
              <p className="text-center text-muted small mb-0 mt-2">
                Already have an account? <Link to="/login" style={{ color: "var(--tep-primary)" }}>Login</Link>
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}