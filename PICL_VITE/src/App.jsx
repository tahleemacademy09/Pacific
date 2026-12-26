import React, { useEffect, useRef, useState } from "react";

const CAPABILITIES = [
  {
    id: "industrial-estates",
    tag: "Industrial development",
    title: "Industrial Estates & Factory Units",
    short: "Industrial parks, estates, serviced plots, factories, workshops and shared facilities.",
    image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1100&q=85",
    detail: "Development, equipping, operation, leasing and management of industrial parks, industrial estates, factory units, workshops and shared industrial facilities.",
    services: ["Industrial estate and park development", "Factory units and production workshops", "Serviced industrial plots", "Shared utilities and facility management"]
  },
  {
    id: "oil-gas",
    tag: "Energy & petroleum",
    title: "Oil, Gas & Tank Farm Support",
    short: "Procurement, equipment, fabrication, storage and operational support across energy value chains.",
    image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1100&q=85",
    detail: "A broad petroleum and gas scope covering equipment supply, fabrication, installation, inspection, maintenance, storage and related support services, subject to applicable licences and approvals.",
    services: ["Oilfield procurement and equipment supply", "Fabrication, installation and maintenance", "Tank farms, depots and product terminals", "Gas handling, storage and distribution support"]
  },
  {
    id: "engineering",
    tag: "EPC & infrastructure",
    title: "Engineering, Procurement & Construction",
    short: "Project delivery, civil works, installation, commissioning and industrial maintenance.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1100&q=85",
    detail: "Engineering, procurement, construction, installation, commissioning, project management and maintenance for industrial and commercial facilities.",
    services: ["Engineering and project management", "Site preparation, roads and drainage", "Utilities and infrastructure installation", "Plant maintenance, inspection and repair"]
  },
  {
    id: "marine",
    tag: "Marine & offshore",
    title: "Marine Logistics & Shore Bases",
    short: "Vessel support, jetties, shore bases, marine equipment and offshore logistics.",
    image: "https://images.unsplash.com/photo-1578575437130-52790d9d4a94?auto=format&fit=crop&w=1100&q=85",
    detail: "Marine support activities include vessel operations, offshore supply, towing, bunkering, jetty and shore-base development, cargo handling and marine equipment maintenance.",
    services: ["Vessel and offshore support services", "Jetties, quays and shore bases", "Marine equipment repair and maintenance", "Cargo handling and marine logistics"]
  },
  {
    id: "agriculture",
    tag: "Agriculture & food",
    title: "Agriculture & Agro-Processing",
    short: "Mechanised farming, irrigation, livestock, aquaculture and food processing.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",
    detail: "Agro-allied activities span crop production, irrigation, livestock, poultry, aquaculture, agricultural commodity handling and processing into market-ready products.",
    services: ["Mechanised crop production and irrigation", "Livestock, poultry and aquaculture", "Grain milling and edible-oil processing", "Food preservation, packaging and distribution"]
  },
  {
    id: "manufacturing",
    tag: "Manufacturing",
    title: "Manufacturing & Packaging",
    short: "Factory operations, assembly, fabrication, packaging and product distribution.",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1100&q=85",
    detail: "Establishment and operation of manufacturing, assembly, fabrication and packaging facilities for industrial, agricultural and consumer products.",
    services: ["Manufacturing and assembly facilities", "Steel and machinery fabrication", "Industrial and consumer packaging", "Quality control and technical services"]
  },
  {
    id: "logistics",
    tag: "Supply chain",
    title: "Warehousing & Logistics",
    short: "Warehouses, cold rooms, freight, haulage, cargo handling and distribution networks.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85",
    detail: "Warehousing and logistics scope includes storage facilities, cold-chain infrastructure, freight forwarding, haulage, cargo consolidation and distribution services.",
    services: ["Warehouses, silos and cold rooms", "Road haulage and freight forwarding", "Cargo consolidation and handling", "Distribution and bonded warehousing"]
  },
  {
    id: "power-water",
    tag: "Utilities & environment",
    title: "Power, Water & Environmental Services",
    short: "Captive power, renewable energy, water treatment and environmental management.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1100&q=85",
    detail: "Development and operation of power and renewable-energy facilities, water infrastructure, effluent treatment, drainage and responsible waste management.",
    services: ["Captive and renewable power solutions", "Water supply, storage and treatment", "Drainage and effluent treatment", "Waste recovery, recycling and disposal"]
  },
  {
    id: "mining",
    tag: "Solid minerals",
    title: "Mining & Solid Minerals",
    short: "Mineral exploration, quarrying, processing, beneficiation and commodity trade.",
    image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1100&q=85",
    detail: "Solid-mineral activities include exploration, prospecting, extraction, quarrying, processing, beneficiation, purchase and sale, subject to required mineral titles and permits.",
    services: ["Exploration and prospecting support", "Quarrying and mineral extraction", "Processing and beneficiation", "Mineral commodity marketing and trade"]
  },
  {
    id: "equipment",
    tag: "Trade & equipment",
    title: "Equipment, Procurement & Trade",
    short: "Industrial machinery, spare parts, raw materials, equipment hire and supply.",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1100&q=85",
    detail: "Procurement, import, export, wholesale, distribution, leasing, hiring, servicing and repair of industrial, agricultural, construction, marine and materials-handling equipment.",
    services: ["Machinery and spare-parts procurement", "Import, export and distribution", "Equipment leasing and hire", "Servicing, testing and repairs"]
  }
];

const SECTORS = ["Industrial Estates", "Oil & Gas Support", "EPC Engineering", "Marine Logistics", "Agro-Processing", "Manufacturing", "Warehousing", "Power & Water"];

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", topic: "Industrial Partnership", message: "" });
  const [sent, setSent] = useState(false);
  const [activeCard, setActiveCard] = useState(0);
  const [selected, setSelected] = useState(() => {
    const id = new URLSearchParams(window.location.search).get("capability");
    return CAPABILITIES.find((item) => item.id === id) || null;
  });
  const carouselRef = useRef(null);

  useEffect(() => {
    const onPopState = () => {
      const id = new URLSearchParams(window.location.search).get("capability");
      setSelected(CAPABILITIES.find((item) => item.id === id) || null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openCapability = (item) => {
    setSelected(item);
    window.history.pushState({}, "", `?capability=${item.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setSelected(null);
    window.history.pushState({}, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCarouselScroll = () => {
    const track = carouselRef.current;
    if (!track) return;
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

  const moveCarousel = (direction) => {
    const track = carouselRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(CAPABILITIES.length - 1, activeCard + direction));
    track.children[next]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  if (selected) {
    return (
      <div className="detail-page">
        <header className="detail-nav">
          <button className="brand brand-button" onClick={goHome}><span className="brand-mark">PI</span><span>Pacific Industrial Complex</span></button>
          <button className="back-link" onClick={goHome}>← Back to overview</button>
        </header>
        <section className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,17,31,.92), rgba(7,17,31,.35)), url(${selected.image})` }}>
          <div className="detail-hero-inner">
            <span className="eyebrow">{selected.tag}</span>
            <h1>{selected.title}</h1>
            <p>{selected.short}</p>
            <a className="pill-btn pill-gold" href="#detail-enquiry">Discuss this capability <span className="arrow-circle">↗</span></a>
          </div>
        </section>
        <main className="detail-content container">
          <div className="detail-copy">
            <span className="section-kicker">Capability overview</span>
            <h2>Building practical capacity for industry.</h2>
            <p>{selected.detail}</p>
            <p className="scope-note">The activities shown describe the company’s stated business scope. Specific projects, locations, operating status and regulated activities are subject to confirmation and applicable approvals.</p>
          </div>
          <div className="detail-services">
            <span className="section-kicker">Areas of scope</span>
            <h2>What this capability covers</h2>
            <ul>{selected.services.map((service) => <li key={service}><span>✓</span>{service}</li>)}</ul>
          </div>
        </main>
        <section className="detail-related">
          <div className="container">
            <div className="section-heading"><div><span className="section-kicker">Explore further</span><h2>Related capabilities</h2></div><button className="text-link" onClick={goHome}>View all capabilities →</button></div>
            <div className="related-grid">
              {CAPABILITIES.filter((item) => item.id !== selected.id).slice(0, 3).map((item) => (
                <button className="related-card" key={item.id} onClick={() => openCapability(item)}>
                  <img src={item.image} alt="" /><span>{item.tag}</span><strong>{item.title}</strong><small>Explore details ↗</small>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="detail-enquiry" className="detail-cta">
          <div className="container detail-cta-inner"><div><span className="section-kicker">Start a conversation</span><h2>Have a project in mind?</h2><p>Contact Pacific Industrial Complex Limited to discuss a potential partnership or enquiry.</p></div><a className="pill-btn pill-gold" href="/#contact">Make an enquiry ↗</a></div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <div className="hero-wrapper">
        <div className="hero-shell">
          <div className="hero-bg-photo" />
          <header className="hero-nav">
            <a href="#top" className="brand"><span className="brand-mark">PI</span><span>Pacific Industrial Complex</span></a>
            <nav className="nav-links"><a href="#top">Home</a><a href="#about">About</a><a href="#capabilities">Capabilities</a><a href="#contact">Contact</a></nav>
            <a href="#contact" className="pill-btn pill-gold">Partner With Us</a>
          </header>
          <div id="top" className="hero-content">
            <span className="hero-eyebrow">PACIFIC INDUSTRIAL COMPLEX LIMITED</span>
            <h1>Building the Infrastructure <span>for Industrial Growth</span></h1>
            <p>Integrated industrial infrastructure, engineering, energy, marine logistics, agro-allied processing and supporting business services across Nigeria.</p>
            <div className="hero-ctas"><a href="#capabilities" className="pill-btn pill-ghost">Explore Scope</a><a href="#contact" className="pill-btn pill-gold">Get Started <span className="arrow-circle">↗</span></a></div>
          </div>
          <div className="carousel-heading"><span>Our areas of capability</span><div className="carousel-controls"><button aria-label="Previous capability" onClick={() => moveCarousel(-1)}>←</button><button aria-label="Next capability" onClick={() => moveCarousel(1)}>→</button></div></div>
          <div className="carousel-track" ref={carouselRef} onScroll={handleCarouselScroll} aria-label="Industrial capabilities image carousel">
            {CAPABILITIES.map((card, index) => {
              const distance = index - activeCard;
              const angle = Math.max(-42, Math.min(42, distance * -13));
              const scale = Math.max(0.76, 1 - Math.abs(distance) * 0.055);
              const depth = Math.max(-130, 35 - Math.abs(distance) * 34);
              return (
                <button key={card.id} className="c-card c-photo" onClick={() => openCapability(card)} style={{ backgroundImage: `linear-gradient(180deg, rgba(7,17,31,.06), rgba(7,17,31,.88)), url(${card.image})`, transform: `perspective(1100px) rotateY(${angle}deg) scale(${scale}) translateZ(${depth}px)`, zIndex: 20 - Math.abs(distance) }}>
                  <span className="c-tag">{card.tag}</span><span className="c-title">{card.title}</span><span className="c-explore">Explore capability ↗</span>
                </button>
              );
            })}
          </div>
          <div className="carousel-indicator"><span>{String(activeCard + 1).padStart(2, "0")}</span><div><i style={{ width: `${((activeCard + 1) / CAPABILITIES.length) * 100}%` }} /></div><span>{String(CAPABILITIES.length).padStart(2, "0")}</span></div>
          <div className="hero-footnote">CAMA 2020 Registered Entity <span className="stars">•</span> Nigeria</div>
        </div>
      </div>

      <div className="logo-strip"><div className="container logo-row">{SECTORS.map((sector) => <span key={sector}>{sector}</span>)}</div></div>

      <section id="about" className="statement-section">
        <div className="container"><div className="statement-eyebrow">• About the company</div><h2 className="statement-heading">An integrated industrial partner building <span className="inline-dot dot-navy">◆</span> smarter, <span className="inline-dot dot-gold">●</span> more resilient infrastructure.</h2><p className="statement-intro">Pacific Industrial Complex Limited is structured to operate across industrial development, infrastructure delivery, energy, marine, agriculture, manufacturing and related commercial services.</p></div>
      </section>

      <section className="facts-section"><div className="container facts-grid">
        <article className="fact-card fact-dark"><span>Nominal share capital</span><strong>₦100M</strong><p>100,000,000 ordinary shares at ₦1 each.</p></article>
        <article className="fact-card"><span>Memorandum scope</span><strong>A – AW</strong><p>Business objects spanning industrial, energy, marine, agricultural and commercial activities.</p></article>
        <article className="fact-card fact-gold"><span>Shareholding structure</span><strong>98% / 2%</strong><p>Share capital allocation as recorded in the company documents.</p></article>
      </div></section>

      <section id="capabilities" className="capabilities-section">
        <div className="container">
          <div className="section-heading"><div><span className="section-kicker">What we do</span><h2>Capabilities across the industrial value chain</h2><p>Explore the company’s business scope and areas of potential service delivery.</p></div><span className="section-count">10 CAPABILITIES</span></div>
          <div className="capability-grid">
            {CAPABILITIES.map((item, index) => <article className="capability-card" key={item.id}>
              <button className="capability-image" onClick={() => openCapability(item)} style={{ backgroundImage: `linear-gradient(180deg, transparent 25%, rgba(7,17,31,.55)), url(${item.image})` }} aria-label={`View ${item.title}`}><span>{String(index + 1).padStart(2, "0")}</span><b>↗</b></button>
              <div className="capability-body"><span>{item.tag}</span><h3>{item.title}</h3><p>{item.short}</p><button className="text-link" onClick={() => openCapability(item)}>View details <span>→</span></button></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="scope-note-band"><div className="container"><span className="section-kicker">Important information</span><p>The website is a corporate overview. Descriptions reflect the company’s stated objects and areas of business scope; they should not be read as confirmation that every facility or service is currently operational. Project details and regulatory approvals will be published when verified.</p></div></section>

      <section id="contact" className="contact-section"><div className="container"><div className="contact-box">
        <div><div className="statement-eyebrow" style={{ textAlign: "left" }}>• Enquiries</div><h2>Partner With Pacific Industrial Complex Limited</h2><p>Reach out to discuss industrial infrastructure development, EPC engineering, energy support, marine logistics, agro-processing or another business enquiry.</p><div className="contact-details"><span>Pacific Industrial Complex Limited</span><span>Nigeria</span><span>Use the enquiry form to start a conversation.</span></div></div>
        <form onSubmit={onSubmit}><div className="field"><label>Full Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></div><div className="field"><label>Email Address</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></div><div className="field"><label>Enquiry Type</label><select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}><option>Industrial Partnership</option><option>EPC & Infrastructure</option><option>Oil, Gas & Energy</option><option>Marine Logistics</option><option>Agro-Allied Processing</option><option>General Enquiry</option></select></div><div className="field"><label>Message</label><textarea rows="4" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your project or enquiry..." /></div><button type="submit" className="pill-btn pill-gold">Send Enquiry ↗</button>{sent && <p className="form-notice">Your enquiry has been prepared in this demo. Live email delivery will be enabled when the contact service is connected.</p>}</form>
      </div></div></section>
      <Footer />
    </div>
  );
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div className="footer-brand"><span className="brand-mark">PI</span><strong>Pacific Industrial Complex Limited</strong><p>Industrial infrastructure, engineering and supporting services.</p></div>
    <div><h4>Explore</h4><a href="/#about">About the company</a><a href="/#capabilities">Our capabilities</a><a href="/#contact">Contact</a></div>
    <div><h4>Business scope</h4><a href="/?capability=industrial-estates">Industrial estates</a><a href="/?capability=oil-gas">Oil & gas support</a><a href="/?capability=engineering">Engineering & EPC</a><a href="/?capability=marine">Marine logistics</a></div>
    <div><h4>More capabilities</h4><a href="/?capability=agriculture">Agriculture & food</a><a href="/?capability=manufacturing">Manufacturing</a><a href="/?capability=logistics">Warehousing & logistics</a><a href="/?capability=power-water">Power & environment</a></div>
  </div><div className="container footer-bottom"><span>© 2026 Pacific Industrial Complex Limited. All rights reserved.</span><span>Corporate information subject to verification.</span></div></footer>;
}
