import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ArrowRight, Mail, Phone } from "lucide-react";

interface OfficeConnectCTAProps {
  onNavigate?: (page: string) => void;
}

/* ─── Intersection reveal hook ─── */
function useInView(threshold = 0.12) {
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
    transform: visible ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.56s ease ${delay}s, transform 0.56s ease ${delay}s`,
  };
}

const trustPoints = [
  { label: "Free 30-Day Trial",  sub: "No credit card required" },
  { label: "Setup in Minutes",   sub: "Easy migration assistance" },
  { label: "24/7 Support",       sub: "Expert help when you need it" },
];

export function OfficeConnectCTA({ onNavigate }: OfficeConnectCTAProps) {
  const handleContactNavigation = () => {
    onNavigate?.("contact?service=officeconnect");
  };

  const { ref, visible } = useInView();
  const [primaryHover, setPrimaryHover]     = useState(false);
  const [secondaryHover, setSecondaryHover] = useState(false);

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "#1C3347" }}
    >
      {/* Subtle radial ambient — top centre */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "none",
        }}
      />

      {/* Hairline top rule */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "rgba(255,255,255,0.15)" }} />

      <div
        className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center"
        style={{
          paddingTop: "clamp(5rem, 10vw, 8rem)",
          paddingBottom: "clamp(5rem, 10vw, 8rem)",
        }}
        ref={ref}
      >
        {/* Eyebrow */}
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-8"
          style={{ ...revealStyle(visible, 0), color: "#60a5fa", letterSpacing: "0.14em" }}
        >
          Get Started Today
        </p>

        {/* Headline */}
        <h2
          className="font-bold text-white mx-auto mb-6"
          style={{
            ...revealStyle(visible, 0.07),
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            maxWidth: "780px",
          }}
        >
          Ready to unify your team's communication?
        </h2>

        {/* Sub-headline */}
        <p
          className="mx-auto mb-12"
          style={{
            ...revealStyle(visible, 0.13),
            fontSize: "clamp(1rem, 1.6vw, 1.15rem)",
            color: "rgba(255,255,255,0.82)",
            maxWidth: "520px",
            lineHeight: 1.65,
          }}
        >
          Join 50,000+ businesses using OfficeConnect for seamless collaboration.
        </p>

        {/* Trust points */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mb-12"
          style={revealStyle(visible, 0.18)}
        >
          {trustPoints.map((tp, i) => (
            <div key={i} className="flex items-start gap-2.5 text-left">
              <CheckCircle2
                style={{ width: "1rem", height: "1rem", color: "#60a5fa", flexShrink: 0, marginTop: "2px" }}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-white" style={{ letterSpacing: "-0.01em" }}>
                  {tp.label}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.72)" }}>
                  {tp.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14"
          style={revealStyle(visible, 0.23)}
        >
          {/* Primary */}
          <button
            className="group inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3.5 rounded-xl text-sm font-semibold text-white cursor-pointer transition-all duration-220"
            style={{
              background: primaryHover ? "#004e96" : "#0060b4",
              boxShadow: primaryHover
                ? "0 12px 36px rgba(0,96,180,0.45)"
                : "0 6px 24px rgba(0,96,180,0.30)",
              letterSpacing: "-0.01em",
            }}
            aria-label="Start your free 30-day trial of OfficeConnect - No credit card required"
            onClick={handleContactNavigation}
            onMouseEnter={() => setPrimaryHover(true)}
            onMouseLeave={() => setPrimaryHover(false)}
          >
            Start Your Free Trial
            <ArrowRight
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              style={{ width: "0.9rem", height: "0.9rem" }}
            />
          </button>

          {/* Secondary */}
          <button
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3.5 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-220"
            style={{
              background: secondaryHover ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.80)",
              border: "1px solid rgba(255,255,255,0.60)",
              color: "#1a5080",
              letterSpacing: "-0.01em",
            }}
            aria-label="Schedule a call with our sales team to discuss OfficeConnect pricing and features"
            onClick={handleContactNavigation}
            onMouseEnter={e => { setSecondaryHover(true); e.currentTarget.style.color = "#0f3d63"; }}
            onMouseLeave={e => { setSecondaryHover(false); e.currentTarget.style.color = "#1a5080"; }}
          >
            Talk to Sales Team
          </button>
        </div>

        {/* Hairline divider */}
        <div
          className="mx-auto mb-8"
          style={{
            ...revealStyle(visible, 0.28),
            height: "1px",
            maxWidth: "320px",
            background: "rgba(255,255,255,0.18)",
          }}
        />

        {/* Contact line */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
          style={revealStyle(visible, 0.3)}
        >
          <a
            href="tel:+912248966000"
            className="inline-flex items-center gap-2 text-xs transition-colors duration-200"
            style={{ color: "rgba(255,255,255,0.72)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.95)")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.72)")}
          >
            <Phone style={{ width: "0.75rem", height: "0.75rem" }} />
            +91-22-48966000
          </a>
          <div className="w-px h-3 hidden sm:block" style={{ background: "rgba(255,255,255,0.22)" }} />
          <a
            href="mailto:sales@netgainstechnologies.com"
            className="inline-flex items-center gap-2 text-xs transition-colors duration-200"
            style={{ color: "rgba(255,255,255,0.72)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.95)")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.72)")}
          >
            <Mail style={{ width: "0.75rem", height: "0.75rem" }} />
            sales@netgainstechnologies.com
          </a>
        </div>
      </div>

      {/* Hairline bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "rgba(255,255,255,0.15)" }} />
    </section>
  );
}
