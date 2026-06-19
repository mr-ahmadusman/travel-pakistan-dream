import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);

  const navLink = (to: string, label: string) => (
    <Link
      to={to}
      className={`tep-nav-link ${pathname === to ? "active" : ""}`}
    >
      {label}
    </Link>
  );

  return (
    <header className="tep-header sticky-top">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
          <span style={{ fontSize: "1.6rem" }}>🏔️</span>
          <span className="fw-bold" style={{ color: "var(--tep-primary)", fontSize: "1.15rem", letterSpacing: "-0.01em" }}>
            Travel Explorer <span style={{ color: "var(--tep-accent)" }}>Pakistan</span>
          </span>
        </Link>

        <nav className="d-none d-lg-flex align-items-center gap-1">
          {navLink("/", "Home")}
          {navLink("/packages", "Packages")}
          {navLink("/about", "About")}
          {navLink("/contact", "Contact")}
        </nav>

        <div className="d-none d-lg-flex align-items-center gap-2">
          {user ? (
            <>
              <span className="text-muted small">Hi, {user.name.split(" ")[0]}</span>
              <button className="tep-btn-outline" onClick={() => signOut()}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="tep-btn-outline">Login</Link>
              <Link to="/register" className="tep-btn-primary">Register</Link>
            </>
          )}
        </div>

        <button
          className="d-lg-none btn btn-link p-2"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          style={{ color: "var(--tep-primary)" }}
        >
          <i className={`bi ${open ? "bi-x-lg" : "bi-list"} fs-3`} />
        </button>
      </div>

      {open && (
        <div className="d-lg-none border-top bg-white">
          <div className="container py-3 d-flex flex-column gap-2">
            {navLink("/", "Home")}
            {navLink("/packages", "Packages")}
            {navLink("/about", "About")}
            {navLink("/contact", "Contact")}
            <div className="d-flex gap-2 pt-2">
              {user ? (
                <button className="tep-btn-outline flex-grow-1" onClick={() => signOut()}>Logout</button>
              ) : (
                <>
                  <Link to="/login" className="tep-btn-outline flex-grow-1 text-center">Login</Link>
                  <Link to="/register" className="tep-btn-primary flex-grow-1 text-center">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}