import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { setStoredUser } from "@/lib/auth";

interface LoginSearch { redirect?: string }

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>): LoginSearch => ({
    redirect: typeof s.redirect === "string" ? s.redirect : undefined,
  }),
  head: () => ({ meta: [{ title: "Login — Travel Explorer Pakistan" }, { name: "description", content: "Login to manage your bookings and trips." }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { redirect } = useSearch({ from: "/login" });
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    // Dummy login — derive name from email
    const name = form.email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    setStoredUser({ name, email: form.email });
    if (redirect) window.location.href = redirect;
    else navigate({ to: "/" });
  };

  return (
    <section className="tep-section">
      <div className="container" style={{ maxWidth: 480 }}>
        <Reveal>
          <div className="tep-form-card">
            <h2 className="fw-bold mb-1" style={{ color: "var(--tep-primary)" }}>Welcome back</h2>
            <p className="text-muted mb-4">Login to book your next adventure.</p>
            <form onSubmit={submit} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <label className="form-label fw-semibold">Password</label>
                <input type="password" className="form-control" value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </div>
              {error && <div className="text-danger small">{error}</div>}
              <button className="tep-btn-primary mt-2">Login</button>
              <p className="text-center text-muted small mb-0 mt-2">
                Don't have an account? <Link to="/register" style={{ color: "var(--tep-primary)" }}>Register</Link>
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}