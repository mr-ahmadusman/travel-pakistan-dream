import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=80",
    title: "Explore Pakistan's Hidden Paradise",
    sub: "Skardu • Hunza • Neelum • Swat",
  },
  {
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80",
    title: "Where Mountains Meet Magic",
    sub: "Curated trips into the Karakoram",
  },
  {
    img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80",
    title: "Valleys That Take Your Breath Away",
    sub: "From emerald rivers to alpine meadows",
  },
  {
    img: "https://images.unsplash.com/photo-1486916856361-1ad27e26a82f?auto=format&fit=crop&w=1920&q=80",
    title: "Wake Up to Nanga Parbat",
    sub: "Fairy Meadows and beyond",
  },
  {
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    title: "Honeymoon Among the Pines",
    sub: "Swat's Switzerland-like serenity",
  },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];

  return (
    <section className="tep-hero d-flex align-items-center justify-content-center">
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          className="tep-hero-slide"
          style={{ backgroundImage: `url(${s.img})` }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </AnimatePresence>

      <motion.div
        key={`c-${i}`}
        className="tep-hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="tep-badge-tag mb-3">Discover Pakistan</div>
        <h1>{s.title}</h1>
        <p className="mt-3 fs-5 opacity-90">{s.sub}</p>
        <div className="mt-4 d-flex flex-wrap justify-content-center gap-3">
          <Link to="/packages" className="tep-btn-accent">
            Explore Packages <i className="bi bi-arrow-right ms-1" />
          </Link>
          <a href="#why-us" className="tep-btn-outline" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", borderColor: "#fff" }}>
            Why Travel With Us
          </a>
        </div>
      </motion.div>

      <div className="tep-hero-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Slide ${idx + 1}`}
            className={idx === i ? "active" : ""}
            onClick={() => setI(idx)}
          />
        ))}
      </div>
    </section>
  );
}