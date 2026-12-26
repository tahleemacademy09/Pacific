import React, { useState } from "react";

const ENQUIRY_TYPES = [
  "Industrial Land Enquiry",
  "Factory Space Enquiry",
  "Warehouse Leasing Enquiry",
  "Investment Enquiry",
  "Industrial / Agro Partnership",
  "General Enquiry"
];

const CORE_PILLARS = [
  {
    code: "01",
    title: "Industrial Park Development",
    desc: "Planning and development of industrial estates, factory units, workshops, serviced land, site preparation and shared industrial facilities."
  },
  {
    code: "02",
    title: "Facilities & Infrastructure",
    desc: "Factory buildings, warehouses, storage facilities, industrial roads, drainage systems, power, water supply and waste management infrastructure."
  },
  {
    code: "03",
    title: "Agro-Allied Development",
    desc: "Dedicated infrastructure supporting commercial farming, irrigation, agricultural processing, grain milling, livestock, aquaculture and cold storage."
  }
];

const SAMPLE_FACILITIES = [
  {
    tag: "Sample Placeholder • Planned Capability",
    title: "Industrial Estates & Factory Units",
    desc: "Modular manufacturing units, workshops, and serviced industrial plots designed for local and international enterprises. Verified project locations will be published once supplied.",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=80"
  },
  {
    tag: "Sample Placeholder • Planned Capability",
    title: "Warehousing & Logistics Hubs",
    desc: "High-bay warehouses, bulk storage facilities, and distribution bays supporting manufacturing and commercial supply chains.",
    img: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80"
  },
  {
    tag: "Sample Placeholder • Planned Capability",
    title: "Agro-Processing & Cold Chain Zones",
    desc: "Grain milling, food production, cold rooms, and agricultural commodity handling facilities tailored to post-harvest value addition.",
    img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80"
  }
];

const SERVICES = [
  { code: "FM", title: "Facility Management", desc: "Structured estate and utility management supporting uninterrupted operations." },
  { code: "EL", title: "Equipment Leasing", desc: "Industrial equipment leasing options aligned with factory and warehouse needs." },
  { code: "WD", title: "Warehousing & Distribution", desc: "Storage, packaging, and distribution infrastructure for commercial goods." },
  { code: "MQ", title: "Maintenance & QC", desc: "Industrial maintenance programmes and dedicated quality control facilities." }
];

const TENANCY_OPTIONS = [
  { title: "Industrial Land Enquiries", desc: "Engage with our team on serviced industrial land development opportunities." },
  { title: "Factory Space Enquiries", desc: "Discuss factory unit specifications for manufacturing and assembly operations." },
  { title: "Warehouse Leasing Enquiries", desc: "Enquire about storage, distribution, and cold-room facility capabilities." },
  { title: "Development Partnerships", desc: "Collaborate on industrial park, agro-processing, or infrastructure investments." }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    enquiryType: ENQUIRY_TYPES[0],
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="brand">
            <div className="brand-mark">PI</div>
            <div className="brand-text">
              <span>PACIFIC</span>
              <small>Industrial Parks Ltd</small>
            </div>
          </a>

          <nav className={`nav ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#development" onClick={() => setMenuOpen(false)}>Industrial Parks</a>
            <a href="#facilities" onClick={() => setMenuOpen(false)}>Facilities</a>
            <a href="#agro" onClick={() => setMenuOpen(false)}>Agro-Allied</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#investment" onClick={() => setMenuOpen(false)}>Investment</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a href="#contact" className="btn btn-gold" onClick={() => setMenuOpen(false)}>Partner With Us</a>
          </nav>

          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="container">
          <span className="hero-eyebrow">Pacific Industrial Parks Ltd</span>
          <h1>Building the Infrastructure for Industrial Growth.</h1>
          <p>
            We develop and manage industrial environments designed to support manufacturing,
            processing, logistics and enterprise development.
          </p>
          <div className="hero-actions">
            <a href="#facilities" className="btn btn-gold">Explore Our Facilities</a>
            <a href="#contact" className="btn btn-white">Partner With Us</a>
          </div>

          <div className="hero-strip">
            <div className="hero-stat">
              <strong>Industrial Estates</strong>
              <span>Serviced land & factory units</span>
            </div>
            <div className="hero-stat">
              <strong>Shared Utilities</strong>
              <span>Roads, power, water & drainage</span>
            </div>
            <div className="hero-stat">
              <strong>Agro-Allied Hubs</strong>
              <span>Milling, processing & cold storage</span>
            </div>
            <div className="hero-stat">
              <strong>Enterprise Support</strong>
              <span>Warehousing & facility management</span>
            </div>
          </div>
        </div>
      </section>

      {/* About & Core Capabilities */}
      <section id="about" className="section">
        <div className="container">
          <div className="eyebrow">About the Organisation</div>
          <h2 className="section-title">Supporting Nigeria's Industrial Growth</h2>
          <p className="section-sub">
            Pacific Industrial Parks Ltd is focused on creating and managing industrial environments
            that support manufacturing, agriculture, processing, storage, distribution and commercial operations.
            We communicate capability and opportunity transparently—verified project sites and completed
            facilities will be published as they are confirmed.
          </p>

          <div id="development" className="grid-3">
            {CORE_PILLARS.map((item) => (
              <div key={item.code} className="card">
                <div className="icon-box">{item.code}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Sample Portfolio */}
      <section id="facilities" className="section section-alt">
        <div className="container">
          <div className="eyebrow">Facilities & Projects Portfolio</div>
          <h2 className="section-title">Developed & Planned Infrastructure</h2>
          <p className="section-sub">
            Representative facility categories showing our development scope. All items below are
            clearly labelled sample placeholders until verified project data is supplied.
          </p>

          <div className="grid-3">
            {SAMPLE_FACILITIES.map((f) => (
              <article key={f.title} className="media-card">
                <img src={f.img} alt={f.title} loading="lazy" />
                <div className="media-card-body">
                  <span className="badge">{f.tag}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial & Commercial Services */}
      <section id="services" className="section">
        <div className="container">
          <div className="eyebrow">Core Services</div>
          <h2 className="section-title">Industrial Solutions</h2>
          <p className="section-sub">
            Operational services designed to keep manufacturers, processors, and logistics operators running efficiently.
          </p>

          <div className="grid-4">
            {SERVICES.map((s) => (
              <div key={s.code} className="card">
                <div className="icon-box">{s.code}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agriculture & Agro-Allied */}
      <section id="agro" className="section section-alt">
        <div className="container">
          <div className="agro-split">
            <div className="agro-content">
              <div className="eyebrow">Agriculture & Agro-Allied Development</div>
              <h2 className="section-title">Powering Agro-Industrial Processing</h2>
              <p className="section-sub">
                Dedicated infrastructure for commercial farming, irrigation, agricultural processing,
                grain milling, food production, livestock and poultry facilities, aquaculture, cold rooms,
                and commodity handling.
              </p>
              <div className="chip-list">
                <span className="chip">Commercial Farming</span>
                <span className="chip">Irrigation Infrastructure</span>
                <span className="chip">Grain Milling</span>
                <span className="chip">Cold Rooms & Storage</span>
                <span className="chip">Aquaculture</span>
                <span className="chip">Livestock & Poultry</span>
              </div>
            </div>
            <img
              className="agro-img"
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
              alt="Agro-industrial development capability"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Investment & Tenancy */}
      <section id="investment" className="section section-navy">
        <div className="container">
          <div className="eyebrow">Investment & Tenancy</div>
          <h2 className="section-title">Partner in Industrial Development</h2>
          <p className="section-sub">
            Dedicated enquiry channels for industrial land, factory space, warehouse leasing,
            agricultural processing partnerships, and investor discussions.
          </p>

          <div className="grid-4">
            {TENANCY_OPTIONS.map((opt) => (
              <div key={opt.title} className="dark-card">
                <h3>{opt.title}</h3>
                <p>{opt.desc}</p>
                <a href="#contact" className="dark-link">Make an Enquiry →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Insights */}
      <section id="news" className="section section-alt">
        <div className="container">
          <div className="eyebrow">News & Insights</div>
          <h2 className="section-title">Updates from Our Industrial Ecosystem</h2>
          <p className="section-sub">
            Company announcements, development milestones, and industry articles will be published here.
          </p>

          <div className="grid-3">
            <div className="card">
              <span className="badge">Announcement Placeholder</span>
              <h3>Industrial Park Planning Framework</h3>
              <p>Draft article slot for verified updates on site preparation and infrastructure milestones.</p>
            </div>
            <div className="card">
              <span className="badge">Insight Placeholder</span>
              <h3>Shared Infrastructure for Manufacturers</h3>
              <p>Editorial slot exploring how reliable roads, power, and water reduce industrial operating friction.</p>
            </div>
            <div className="card">
              <span className="badge">Insight Placeholder</span>
              <h3>Agro-Processing & Cold Chain Readiness</h3>
              <p>Editorial slot covering grain milling, storage, and post-harvest value chain development.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Enquiry Forms */}
      <section id="contact" className="section">
        <div className="container">
          <div className="eyebrow">Enquiry & Contact</div>
          <h2 className="section-title">Get in Touch with Pacific Industrial Parks Ltd</h2>
          <div className="contact-grid">
            <div>
              <p className="section-sub">
                Select your enquiry type—industrial land, factory space, warehousing, investment,
                partnerships, or general enquiries—and our team will follow up directly.
              </p>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="whatsapp-btn"
              >
                Chat on WhatsApp
              </a>
              <p style={{ marginTop: "1.25rem", fontSize: "0.86rem", color: "#64748B" }}>
                Google Maps embed will be activated once a verified business address is supplied.
              </p>
            </div>

            <form className="form-card" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="company">Company / Organisation</label>
                  <input
                    id="company"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Organisation name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="enquiryType">Enquiry Type</label>
                  <select
                    id="enquiryType"
                    value={form.enquiryType}
                    onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                  >
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your industrial space, facility, or partnership requirements..."
                />
              </div>

              <button type="submit" className="btn btn-gold">Submit Enquiry</button>
              {submitted && (
                <div className="notice">
                  Thank you—your <strong>{form.enquiryType}</strong> draft has been captured. Connect this form to your backend or email API to receive live submissions.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <strong style={{ color: "#fff", fontSize: "1rem" }}>PACIFIC INDUSTRIAL PARKS LTD</strong>
              <p style={{ fontSize: "0.84rem", marginTop: "0.35rem", maxWidth: "46ch" }}>
                Developing and managing industrial environments designed to support manufacturing,
                processing, logistics and enterprise development.
              </p>
            </div>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#facilities">Facilities</a>
              <a href="#agro">Agro-Allied</a>
              <a href="#investment">Investment</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Pacific Industrial Parks Ltd. All rights reserved.</span>
            <span>Part of the Pacific Industrial corporate ecosystem</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
