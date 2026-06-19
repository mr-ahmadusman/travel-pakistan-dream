import { Link } from "@tanstack/react-router";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="tep-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="text-white fw-bold">🏔️ Travel Explorer Pakistan</h5>
            <p className="mt-3">
              Curated journeys to Pakistan's most breathtaking valleys and peaks — from Skardu to Swat,
              we craft trips that feel personal.
            </p>
            <div className="d-flex gap-3 mt-3 fs-5">
              <a href="#" aria-label="Facebook"><i className="bi bi-facebook" /></a>
              <a href="#" aria-label="Instagram"><i className="bi bi-instagram" /></a>
              <a href="#" aria-label="Twitter"><i className="bi bi-twitter-x" /></a>
              <a href="#" aria-label="YouTube"><i className="bi bi-youtube" /></a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h6 className="text-white fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/packages">Packages</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="text-white fw-bold mb-3">Contact</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><i className="bi bi-geo-alt me-2" />Blue Area, Islamabad</li>
              <li><i className="bi bi-telephone me-2" />+92 300 1234567</li>
              <li><i className="bi bi-envelope me-2" />hello@travelexplorer.pk</li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h6 className="text-white fw-bold mb-3">Newsletter</h6>
            <p className="small">Get monthly trip ideas and exclusive deals.</p>
            <form
              onSubmit={(e) => { e.preventDefault(); setSubscribed(true); setEmail(""); }}
              className="d-flex gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="form-control form-control-sm"
              />
              <button className="tep-btn-accent" style={{ padding: "0.45rem 1rem" }}>Join</button>
            </form>
            {subscribed && <div className="small mt-2" style={{ color: "var(--tep-accent)" }}>Subscribed! 🎉</div>}
          </div>
        </div>
        <hr className="my-4" style={{ borderColor: "rgba(255,255,255,0.1)" }} />
        <div className="d-flex flex-wrap justify-content-between gap-2 small">
          <span>© {new Date().getFullYear()} Travel Explorer Pakistan. All rights reserved.</span>
          <span>Crafted with ❤️ in Pakistan</span>
        </div>
      </div>
    </footer>
  );
}