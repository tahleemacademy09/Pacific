import React, { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 3800;
// Cards sit side by side across the full width and only curve near the screen edges.
const GAP = 18;            // space between cards, px
const CURVE_START = 0.45;  // 0 = curve from the centre, 1 = only at the very edge
const CURVE_ANGLE = 48;    // how far the edge cards turn, degrees
const CURVE_DEPTH = 160;   // how far the edge cards sit back, px

export default function RingCarousel({ items, onOpen }) {
  const count = items.length;
  const step = 360 / count;

  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const angle = useRef(0);       // current rotation in degrees
  const target = useRef(0);      // rotation we are easing towards
  const drag = useRef(null);
  const justDragged = useRef(false);
  const paused = useRef(false);
  const visible = useRef(true);
  const lastMove = useRef(0);
  const frame = useRef(0);
  const [active, setActive] = useState(0);

  // Degrees of rotation per pixel dragged, so the cards follow the finger.
  const dragRatio = () => step / ((cardRefs.current[0]?.offsetWidth || 230) + GAP);

  // Paint directly to the DOM so React does not re-render on every frame.
  const paint = useCallback(() => {
    const half = (stageRef.current?.clientWidth || 1) / 2;
    const spacing = (cardRefs.current[0]?.offsetWidth || 230) + GAP;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      // How many places this card is from the front, wrapped so the loop never ends.
      const turn = ((((i * step + angle.current) % 360) + 540) % 360) - 180;
      const place = turn / step;
      const x = place * spacing;
      const t = Math.max(0, Math.min(1, (Math.abs(x) / half - CURVE_START) / (1.1 - CURVE_START)));
      const curve = t * t * (3 - 2 * t); // smooth start and finish
      card.style.transform =
        `translateX(${x.toFixed(1)}px) translateZ(${(-curve * CURVE_DEPTH).toFixed(1)}px) ` +
        `rotateY(${(Math.sign(x) * curve * CURVE_ANGLE).toFixed(2)}deg)`;
      card.style.setProperty("--shade", (curve * 0.45).toFixed(3));
      // Fade only at the point where a card jumps from one end of the loop to the other.
      const opacity = Math.max(0, Math.min(1, (count / 2 - Math.abs(place)) * 2));
      card.style.opacity = opacity.toFixed(3);
      card.style.visibility = opacity ? "visible" : "hidden";
    });
    const index = ((Math.round(-angle.current / step) % count) + count) % count;
    setActive((current) => (current === index ? current : index));
  }, [count, step]);

  const animate = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let previous = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - previous);
      previous = now;
      const gap = target.current - angle.current;
      if (reduced || Math.abs(gap) < 0.05) {
        angle.current = target.current;
        paint();
        return;
      }
      angle.current += gap * (1 - Math.exp(-dt / 140));
      paint();
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [paint]);

  const rotateBy = useCallback((cards) => {
    target.current = (Math.round(target.current / step) - cards) * step;
    animate();
  }, [animate, step]);

  const bringToFront = (index) => {
    const wanted = -index * step;
    const delta = ((((wanted - target.current) % 360) + 540) % 360) - 180; // shortest way round
    target.current += delta;
    animate();
  };

  useEffect(() => {
    paint();
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; });
    observer.observe(stageRef.current);
    const resize = new ResizeObserver(paint);
    resize.observe(stageRef.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = reduced ? null : setInterval(() => {
      if (!paused.current && !drag.current && visible.current && !document.hidden) rotateBy(1);
    }, AUTOPLAY_MS);
    return () => {
      observer.disconnect();
      resize.disconnect();
      clearInterval(timer);
      cancelAnimationFrame(frame.current);
    };
  }, [paint, rotateBy]);

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    cancelAnimationFrame(frame.current);
    justDragged.current = false;
    drag.current = { x: event.clientX, lastX: event.clientX, start: angle.current, velocity: 0, moved: false };
    lastMove.current = performance.now();
  };

  const onPointerMove = (event) => {
    const d = drag.current;
    if (!d) return;
    const dx = event.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      stageRef.current.setPointerCapture(event.pointerId);
      stageRef.current.classList.add("is-dragging");
    }
    const now = performance.now();
    d.velocity = ((event.clientX - d.lastX) * dragRatio()) / Math.max(8, now - lastMove.current);
    d.lastX = event.clientX;
    lastMove.current = now;
    angle.current = target.current = d.start + dx * dragRatio();
    paint();
  };

  const onPointerEnd = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    stageRef.current.classList.remove("is-dragging");
    justDragged.current = d.moved;
    // A quick flick carries on spinning, then settles on the nearest card.
    const flick = performance.now() - lastMove.current < 100 ? d.velocity * 220 : 0;
    target.current = Math.round((angle.current + Math.max(-180, Math.min(180, flick))) / step) * step;
    animate();
  };

  const onCardClick = (event, index) => {
    if (justDragged.current && event.detail !== 0) return; // keyboard activation always works
    if (index === active) onOpen(items[index]);
    else bringToFront(index);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); rotateBy(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); rotateBy(-1); }
  };

  return (
    <section
      className="ring"
      aria-roledescription="carousel"
      aria-label="Our areas of capability"
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
      onFocus={() => { paused.current = true; }}
      onBlur={() => { paused.current = false; }}
      onKeyDown={onKeyDown}
    >
      <p className="ring-label">Our areas of capability</p>

      <div
        ref={stageRef}
        className="ring-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div className="ring-spin">
          {items.map((item, i) => (
            <div key={item.id} ref={(el) => { cardRefs.current[i] = el; }} className="ring-card">
              <button
                className="ring-face ring-front"
                style={{ backgroundImage: `linear-gradient(180deg, rgba(7,17,31,.15), rgba(7,17,31,.92)), url(${item.image})` }}
                onClick={(event) => onCardClick(event, i)}
                tabIndex={i === active ? 0 : -1}
                aria-hidden={i !== active}
              >
                <span className="ring-tag">{item.tag}</span>
                <span className="ring-title">{item.title}</span>
                <span className="ring-more">Explore capability ↗</span>
              </button>
            </div>
          ))}
        </div>
        <div className="ring-floor" aria-hidden="true" />
      </div>

      <div className="ring-controls">
        <button type="button" aria-label="Previous capability" onClick={() => rotateBy(-1)}>←</button>
        <span aria-live="off">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        <button type="button" aria-label="Next capability" onClick={() => rotateBy(1)}>→</button>
      </div>
      <p className="ring-hint">Drag or swipe to spin</p>
    </section>
  );
}
