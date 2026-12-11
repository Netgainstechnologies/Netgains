import { useEffect, useRef, useState, useCallback } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

/* ─── Intersection reveal hook ─── */
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function revealStyle(visible: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(18px)",
    transition: `opacity 0.52s ease ${delay}s, transform 0.52s ease ${delay}s`,
  };
}

/* ─── Data ─── */
const testimonials = [
  {
    quote: "Switching to OfficeConnect cut our communication costs by 60% while giving us more features. The integrated chat and video have transformed how our team collaborates.",
    author: "Priya Sharma",
    role: "Operations Director",
    company: "TechVista Solutions",
    initials: "PS",
    rating: 5,
  },
  {
    quote: "Having everything in one platform is a game-changer. No more switching between apps, and our team productivity has increased noticeably since the migration.",
    author: "Rajesh Kumar",
    role: "IT Manager",
    company: "Apex Manufacturing",
    initials: "RK",
    rating: 5,
  },
  {
    quote: "The India-based data centers and DPDPA compliance were non-negotiables for us. OfficeConnect delivered on both, plus the support team is exceptional.",
    author: "Anita Desai",
    role: "Chief Compliance Officer",
    company: "SecureBank India",
    initials: "AD",
    rating: 5,
  },
];

/* ─── Avatar colour pairs — one per testimonial, all muted/professional ─── */
const avatarPalette = [
  { bg: "rgba(0,96,180,0.12)",  color: "#0060b4" },
  { bg: "rgba(8,153,73,0.12)",  color: "#067A3A" },
  { bg: "rgba(100,75,160,0.12)", color: "#5b4fa8" },
];

/* ═══════════════════════════════════════
   Main export
═══════════════════════════════════════ */
export function OfficeConnectTestimonials() {
  const header = useInView();
  const body   = useInView(0.06);

  const [active, setActive]       = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dir, setDir]             = useState<"left" | "right">("right");
  const [paused, setPaused]       = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((next: number, direction: "left" | "right") => {
    if (animating) return;
    setDir(direction);
    setAnimating(true);
    setTimeout(() => {
      setActive(next);
      setAnimating(false);
    }, 380);
  }, [animating]);

  const prev = useCallback(() => {
    const next = (active - 1 + testimonials.length) % testimonials.length;
    goTo(next, "left");
  }, [active, goTo]);

  const next = useCallback(() => {
    const nextIdx = (active + 1) % testimonials.length;
    goTo(nextIdx, "right");
  }, [active, goTo]);

  /* Auto-advance */
  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(() => next(), 5000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [active, paused, next]);

  const t = testimonials[active];
  const palette = avatarPalette[active];

  /* Slide animation */
  const slideStyle: React.CSSProperties = {
    opacity: animating ? 0 : 1,
    transform: animating
      ? `translateX(${dir === "right" ? "-24px" : "24px"})`
      : "translateX(0)",
    transition: "opacity 0.36s ease, transform 0.36s ease",
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden"
      style={{
        background: "#F7FAFD",
        paddingTop: "clamp(4rem, 8vw, 6.5rem)",
        paddingBottom: "clamp(4rem, 8vw, 6.5rem)",
        borderTop: "1px solid rgba(0,0,0,0.06)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Ambient radial */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 0%, rgba(0,96,180,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* ── Header ── */}
        <div
          className="max-w-2xl mb-14 md:mb-16"
          ref={header.ref}
          style={revealStyle(header.visible)}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ color: "#0060b4", letterSpacing: "0.12em" }}
          >
            Customer Stories
          </p>
          <h2
            className="font-bold text-gray-900 mb-5"
            style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
          >
            Trusted by{" "}
            <span style={{ color: "#0060b4" }}>Indian businesses</span>
          </h2>
          <p
            className="text-gray-500 leading-relaxed"
            style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}
          >
            See what our customers say about their OfficeConnect experience.
          </p>
        </div>

        {/* ── Carousel + side cards ── */}
        <div ref={body.ref} style={revealStyle(body.visible, 0.08)}>
          <div className="grid lg:grid-cols-3 gap-5 items-stretch">

            {/* ── Side cards (desktop only) ── */}
            {testimonials.map((item, i) => {
              if (i === active) return null;
              const pal = avatarPalette[i];
              return (
                <SideCard
                  key={i}
                  item={item}
                  palette={pal}
                  onClick={() => goTo(i, i > active ? "right" : "left")}
                />
              );
            })}

            {/* ── Active card — always rendered, spans remaining col on desktop ── */}
            <div
              className="lg:col-span-1 order-first lg:order-none rounded-2xl border bg-white flex flex-col"
              style={{
                /* active card takes the "middle" feel by being the largest */
                gridColumn: "span 1",
                borderColor: "rgba(0,96,180,0.22)",
                boxShadow: "0 12px 48px rgba(0,96,180,0.10), 0 2px 12px rgba(0,0,0,0.06)",
              }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="p-8 md:p-10 flex flex-col flex-1" style={slideStyle}>
                {/* Quote mark */}
                <div className="mb-6">
                  <Quote
                    style={{
                      width: "2rem",
                      height: "2rem",
                      color: "#0060b4",
                      opacity: 0.25,
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} style={{ width: "1rem", height: "1rem", fill: "#f59e0b", color: "#f59e0b" }} aria-hidden="true" />
                  ))}
                </div>

                {/* Quote text */}
                <p
                  className="text-gray-700 leading-relaxed flex-1 mb-8"
                  style={{ fontSize: "clamp(0.95rem, 1.3vw, 1.05rem)", letterSpacing: "-0.005em" }}
                >
                  "{t.quote}"
                </p>

                {/* Divider */}
                <div className="h-px mb-6" style={{ background: "rgba(0,0,0,0.07)" }} />

                {/* Author */}
                <div className="flex items-center gap-4">
                  <span
                    className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: palette.bg, color: palette.color, border: `1.5px solid ${palette.color}30` }}
                  >
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900" style={{ letterSpacing: "-0.01em" }}>
                      {t.author}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{t.role}</p>
                    <p className="text-xs text-gray-400">{t.company}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Controls ── */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > active ? "right" : "left")}
                  className="rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: i === active ? "24px" : "7px",
                    height: "7px",
                    background: i === active ? "#0060b4" : "rgba(0,96,180,0.22)",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer"
                style={{
                  borderColor: "rgba(0,0,0,0.12)",
                  background: "white",
                  color: "#374151",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,96,180,0.35)";
                  (e.currentTarget as HTMLElement).style.color = "#0060b4";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,0,0,0.12)";
                  (e.currentTarget as HTMLElement).style.color = "#374151";
                }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft style={{ width: "1rem", height: "1rem" }} />
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer"
                style={{
                  borderColor: "rgba(0,0,0,0.12)",
                  background: "white",
                  color: "#374151",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,96,180,0.35)";
                  (e.currentTarget as HTMLElement).style.color = "#0060b4";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,0,0,0.12)";
                  (e.currentTarget as HTMLElement).style.color = "#374151";
                }}
                aria-label="Next testimonial"
              >
                <ChevronRight style={{ width: "1rem", height: "1rem" }} />
              </button>
            </div>
          </div>

          {/* Auto-play progress bar */}
          <div className="mt-4 h-px rounded-full overflow-hidden" style={{ background: "rgba(0,96,180,0.10)" }}>
            {!paused && (
              <div
                key={`${active}-${paused}`}
                className="h-full rounded-full"
                style={{
                  background: "#0060b4",
                  animation: "testimonialProgress 5s linear forwards",
                }}
              />
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes testimonialProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </section>
  );
}

/* ─── Side card (desktop — non-active testimonials) ─── */
function SideCard({
  item,
  palette,
  onClick,
}: {
  item: typeof testimonials[0];
  palette: { bg: string; color: string };
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      className="rounded-2xl border bg-white flex flex-col cursor-pointer hidden lg:flex"
      style={{
        borderColor: hovered ? "rgba(0,96,180,0.18)" : "rgba(0,0,0,0.07)",
        boxShadow: hovered
          ? "0 8px 28px rgba(0,96,180,0.08), 0 2px 8px rgba(0,0,0,0.05)"
          : "0 1px 4px rgba(0,0,0,0.04)",
        opacity: hovered ? 1 : 0.72,
        transition: "border-color 0.22s ease, box-shadow 0.22s ease, opacity 0.22s ease",
      }}
      onClick={onClick}
      onKeyDown={e => e.key === "Enter" && onClick()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="p-7 flex flex-col flex-1">
        {/* Stars */}
        <div className="flex gap-1 mb-5">
          {[...Array(item.rating)].map((_, i) => (
            <Star key={i} style={{ width: "0.85rem", height: "0.85rem", fill: "#f59e0b", color: "#f59e0b" }} aria-hidden="true" />
          ))}
        </div>

        {/* Quote — truncated */}
        <p
          className="text-gray-500 leading-relaxed flex-1 mb-6 line-clamp-4"
          style={{ fontSize: "0.875rem" }}
        >
          "{item.quote}"
        </p>

        {/* Divider */}
        <div className="h-px mb-5" style={{ background: "rgba(0,0,0,0.06)" }} />

        {/* Author */}
        <div className="flex items-center gap-3">
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: palette.bg, color: palette.color, border: `1.5px solid ${palette.color}30` }}
          >
            {item.initials}
          </span>
          <div>
            <p className="text-xs font-semibold text-gray-900">{item.author}</p>
            <p className="text-xs text-gray-400 mt-0.5">{item.company}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
