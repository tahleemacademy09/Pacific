import React, { useState } from "react";

const CAROUSEL_CARDS = [
  {
    type: "photo",
    tilt: "tilt-l2",
    tag: "Industrial Development",
    title: "Industrial Estates & Factory Units",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=85"
  },
  {
    type: "photo",
    tilt: "tilt-l1",
    tag: "Clause B / U",
    title: "Petroleum, Tank Farms & Support",
    img: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=85"
  },
  {
    type: "photo",
    tilt: "tilt-c",
    tag: "Engineering",
    title: "Engineering, Procurement & Maintenance",
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=85"
  },
  {
    type: "photo",
    tilt: "tilt-r1",
    tag: "Energy Infrastructure",
    title: "Captive & Renewable Energy Systems",
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=85"
  },
  {
    type: "photo",
    tilt: "tilt-r2",
    tag: "Marine Logistics",
    title: "Offshore Vessels, Jetties & Shore Bases",
    img: "https://images.unsplash.com/photo-1578575437130-52790d9d4a94?auto=format&fit=crop&w=800&q=85"
  }
];

const SECTORS = [
  "Industrial Estates",
  "Oil & Gas Support",
  "EPC Engineering",
  "Captive Power",
  "Marine Logistics",
  "Agro-Processing"
];

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Industrial Partnership",
    message: ""
  });
  const [sent, setSent] = useState(false);
  const [activeCard, setActiveCard] = useState(0);

  const handleCarouselScroll = (event) => {
    const track = event.currentTarget;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;
    Array.from(track.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    setActiveCard((current) => current === closestIndex ? current : closestIndex);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      {/* Rounded Hero Shell */}
      <div className="hero-wrapper">
        <div className="hero-shell">
          <div className="hero-bg-photo" />

          <header className="hero-nav">
            <a href="#top" className="brand">
              <div className="brand-mark">PI</div>
              <span>Pacific Industrial Complex</span>
            </a>

            <nav className="nav-links">
              <a href="#top">Home</a>
              <a href="#about">About</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#contact">Contact</a>
            </nav>

            <a href="#contact" className="pill-btn pill-gold">
              Partner With Us
            </a>
          </header>

          <div id="top" className="hero-content">
            <h1>
              Building the Infrastructure <span>for Industrial Growth</span>
            </h1>
            <p>
              Pacific Industrial Complex Limited brings together industrial park development,
              energy support, marine logistics, EPC engineering, and agro-allied processing
              capabilities across Nigeria.
            </p>
            <div className="hero-ctas">
              <a href="#capabilities" className="pill-btn pill-ghost">Explore Scope</a>
              <a href="#contact" className="pill-btn pill-gold">
                Get Started <span className="arrow-circle">↗</span>
              </a>
            </div>
          </div>

          {/* 3D Coverflow Carousel */}
          <div className="carousel-track" onScroll={handleCarouselScroll} aria-label="Industrial capabilities image carousel">
            {CAROUSEL_CARDS.map((card, i) => {
              const distance = i - activeCard;
              const angle = Math.max(-38, Math.min(38, distance * -15));
              const scale = Math.max(0.78, 1 - Math.abs(distance) * 0.075);
              const depth = Math.max(-110, 35 - Math.abs(distance) * 42);
              return (
                <div
                  key={i}
                  className={`c-card ${card.tilt} ${card.type === "photo" ? "c-photo" : ""}`}
                  style={{
                    backgroundImage: card.img ? `url(${card.img})` : undefined,
                    transform: `perspective(1000px) rotateY(${angle}deg) scale(${scale}) translateZ(${depth}px)`,
                    zIndex: 10 - Math.abs(distance)
                  }}
                >
                  <span className="c-tag">{card.tag}</span>
                  {card.metric && <div className="c-metric">{card.metric}</div>}
                  <div className="c-title">{card.title}</div>
                </div>
              );
            })}
          </div>

          <div className="hero-footnote">
            CAMA 2020 Registered Entity • Stamp Duty Cert: 2026-2614-95590-70706
            <span className="stars">★★★★★</span>
          </div>
        </div>
      </div>

      {/* Sector Strip */}
      <div className="logo-strip">
        <div className="container logo-row">
          {SECTORS.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>

      {/* Centered Statement */}
      <section id="about" className="statement-section">
        <div className="container">
          <div className="statement-eyebrow">• About Us</div>
          <h2 className="statement-heading">
            An integrated industrial partner dedicated to building{" "}
            <span className="inline-dot dot-navy">◆</span> smarter{" "}
            <span className="muted">and</span>{" "}
            <span className="inline-dot dot-gold">●</span>{" "}
            <span className="muted">more resilient infrastructure</span>
          </h2>
        </div>
      </section>

      {/* 3-Column Bento Grid */}
      <section id="capabilities" className="bento-section">
        <div className="container">
          <div className="bento-grid">
            {/* Column 1 */}
            <div className="bento-col">
              <div className="bento-card navy" style={{ flex: 1 }}>
                <div>
                  <div className="bento-label">Nominal Share Capital</div>
                  <div className="bento-big">₦100M</div>
                </div>
                <p className="bento-desc">
                  100,000,000 ordinary shares at ₦1 each. Private Company Limited by Shares
                  incorporated in the Federal Republic of Nigeria.
                </p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="bento-col">
              <div className="bento-card" style={{ flex: 1 }}>
                <div>
                  <div className="bento-label">Memorandum Scope</div>
                  <div className="bento-big">A – AW</div>
                </div>
                <p className="bento-desc">
                  Covering industrial parks, petroleum & oilfield services, marine vessels,
                  jetties, warehouses, silos, cold rooms, mining, and agro-allied processing.
                </p>
              </div>
            </div>

            {/* Column 3 */}
            <div className="bento-col">
              <div className="bento-card gold" style={{ flex: 1 }}>
                <div>
                  <div className="bento-label">Subscribers</div>
                  <div className="bento-big">98% / 2%</div>
                </div>
                <p className="bento-desc">
                  Backed by Sani Mansur Gwarzo (98,000,000 shares) and Hamza Habib
                  (2,000,000 shares).
                </p>
              </div>
              <div className="bento-bar">
                <span style={{ fontSize: "0.82rem", color: "#CBD5E1" }}>Jurisdiction</span>
                <strong style={{ color: "#D49B35" }}>Nigeria</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-box">
            <div>
              <div className="statement-eyebrow" style={{ textAlign: "left" }}>• Enquiries</div>
              <h2 style={{ fontSize: "1.65rem", color: "#0B192C", marginBottom: "0.75rem" }}>
                Partner With Pacific Industrial Complex Limited
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.92rem" }}>
                Reach out for industrial infrastructure development, EPC engineering, energy
                support, marine logistics, or agro-processing partnerships.
              </p>
            </div>

            <form onSubmit={onSubmit}>
              <div className="field">
                <label>Full Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                />
              </div>
              <div className="field">
                <label>Enquiry Type</label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                >
                  <option>Industrial Partnership</option>
                  <option>EPC & Infrastructure</option>
                  <option>Energy & Marine Logistics</option>
                  <option>Agro-Allied Processing</option>
                  <option>General Enquiry</option>
                </select>
              </div>
              <div className="field">
                <label>Message</label>
                <textarea
                  rows="3"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project or enquiry..."
                />
              </div>
              <button type="submit" className="pill-btn pill-gold">Send Enquiry</button>
              {sent && (
                <p style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "#065F46" }}>
                  Draft enquiry captured for {form.topic}. Connect this form to your backend or email API for live delivery.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 Pacific Industrial Complex Limited. All rights reserved.</span>
          <span>Stamp Duty Cert: 2026-2614-95590-70706</span>
        </div>
      </footer>
    </div>
  );
}
