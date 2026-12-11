import image_2026_06_23_11_00_57_1_2 from '@/assets/2026-06-23_11-00-57 1.png'   
import image_2026_06_23_11_00_57_1_1 from '@/imports/2026-06-23_11-00-57_1-1.png'
import image_2026_06_23_11_00_57_1 from '@/imports/2026-06-23_11-00-57_1.png'
import { Shield, Clock, Headphones, CheckCircle2, ArrowRight } from "lucide-react";
import dashboardImg from "@/imports/2026-06-23_11-04-35_1.png";
import { ProductDeckAccess } from "../shared/ProductDeckAccess";

// // TODO: Replace this with the real brochure PDF/PPT link when available.
// const BROCHURE_URL = "#";

interface OfficeConnectHeroProps { 
  onNavigate?: (page: string) => void;
}

export function OfficeConnectHero({ onNavigate }: OfficeConnectHeroProps) {
  const handleContactNavigation = () => {
    onNavigate?.("contact?service=officeconnect");
  };

  return (
    <section
      className="relative bg-white overflow-hidden max-w-full"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 60% -10%, rgba(0,96,180,0.07) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(8,153,73,0.05) 0%, transparent 60%), #ffffff",
      }}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,96,180,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,96,180,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-0 md:pt-14 md:pb-0 lg:pt-20 lg:pb-0 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12 items-start">

          {/* ── Left: Content — 2 of 5 cols ── */}
          <div
            className="lg:col-span-2 text-center lg:text-left max-w-full animate-fade-in-up lg:pt-6"
            style={{ animationDelay: "0ms", opacity: 0, animationFillMode: "forwards" }}
          >
            {/* Eyebrow badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border"
                style={{ background: "rgba(0,96,180,0.07)", borderColor: "rgba(0,96,180,0.18)", color: "#0060b4" }}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                Business Collaboration Suite
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border"
                style={{ background: "rgba(8,153,73,0.07)", borderColor: "rgba(8,153,73,0.2)", color: "#067A3A" }}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                Enterprise-Ready
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-bold leading-tight tracking-tight text-gray-900 mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", letterSpacing: "-0.03em" }}
            >
              <span style={{ color: "#0060b4" }}>OfficeConnect</span>
            </h1>

            {/* Sub-headline */}
            <h2
              className="font-semibold text-gray-800 mb-6 leading-snug"
              style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.75rem)", letterSpacing: "-0.02em" }}
            >
              Enterprise Email + Collab.{" "}
              <span className="text-gray-700 font-normal">Mail, Files, Docs, WorkHub, Meetings & Identity — in one workspace.</span>
            </h2>

            {/* Body */}
            <p className="text-base md:text-lg text-gray-500 mb-9 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              OfficeConnect brings your team's mail, files, documents, tasks, and meetings into one secure workspace — so conversations stay connected, work keeps moving, and nothing gets lost along the way.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4 justify-center lg:justify-start max-w-full">
              <button
                className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm font-semibold rounded-lg text-white transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
                style={{ background: "#0060b4", letterSpacing: "-0.01em" }}
                aria-label="Request a walkthrough of OfficeConnect"
                onClick={handleContactNavigation}
                onMouseEnter={e => (e.currentTarget.style.background = "#004e96")}
                onMouseLeave={e => (e.currentTarget.style.background = "#0060b4")}
              >
                Request a Walkthrough
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
            
            {/* Product Deck Access */}
            <div className="flex justify-center lg:justify-start mb-7">
             <ProductDeckAccess
               pdfUrl="https://efrehhkjmormfhcbbozn.supabase.co/storage/v1/object/public/doc/OfficeConnect-Brochure-India-SaaS.pdf"
               accentColor="#0060b4"
               hoverBgColor="rgba(0,96,180,0.06)"
               hoverTextColor="#004e96"
             />
            </div>

            {/* View Brochure link
            <div className="flex justify-center lg:justify-start mb-7">
              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 cursor-pointer"
                style={{ color: "#0060b4" }}
                aria-label="View OfficeConnect brochure (opens in a new tab)"
                onMouseEnter={e => (e.currentTarget.style.color = "#004e96")}
                onMouseLeave={e => (e.currentTarget.style.color = "#0060b4")}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <path d="M14 2v6h6" />
                  <line x1="9" y1="13" x2="15" y2="13" />
                  <line x1="9" y1="17" x2="15" y2="17" />
                </svg>
                View Brochure
              </a>
            </div> */}


            {/* Trust strip */}
            <div
              className="hidden lg:flex items-center gap-6 mt-10 pt-8 border-t"
              style={{ borderColor: "rgba(0,0,0,0.07)" }}
            >
              <TrustBadge icon={<Clock className="w-4 h-4" style={{ color: "#0060b4" }} />} label="99.9% Uptime SLA" />
              <div className="w-px h-8 bg-gray-200" />
              <TrustBadge icon={<Headphones className="w-4 h-4" style={{ color: "#067A3A" }} />} label="24/7 Expert Support" />
              <div className="w-px h-8 bg-gray-200" />
              <TrustBadge icon={<Shield className="w-4 h-4" style={{ color: "#226DB4" }} />} label="ISO 27001 Secured" />
            </div>
          </div>

          {/* ── Right: Product Visual — 3 of 5 cols ── */}
          <div
            className="lg:col-span-3 relative max-w-full animate-fade-in-up"
            style={{ animationDelay: "120ms", opacity: 0, animationFillMode: "forwards" }}
          >
            {/* Floating glow behind card */}
            <div
              className="absolute -inset-4 rounded-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 60% 40%, rgba(0,96,180,0.10) 0%, transparent 70%)",
              }}
            />

            {/* Main dashboard card */}
            <div
              className="relative rounded-2xl border overflow-hidden"
              style={{
                borderColor: "rgba(0,0,0,0.08)",
                boxShadow: "0 24px 64px rgba(0,96,180,0.10), 0 4px 16px rgba(0,0,0,0.07)",
                animation: "heroFloat 5s ease-in-out infinite",
                background: "#f5f6f8",
              }}
            >
              {/* Window chrome bar */}
              <div className="flex items-center gap-1.5 px-4 py-2.5" style={{ background: "#f0f1f3", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
                <span className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 opacity-80" />
                <span className="ml-3 text-xs text-gray-400 font-medium tracking-wide">OfficeConnect — Dashboard</span>
              </div>

              {/* Real product screenshot */}
              <img
                src={image_2026_06_23_11_00_57_1_2}
                alt="OfficeConnect product dashboard showing project management, tasks, and team collaboration features"
                className="w-full block"
                style={{ objectFit: "contain", objectPosition: "top left", width: "100%", height: "auto", display: "block" }}
              />
            </div>

          </div>
        </div>

        {/* Mobile trust strip */}
        <div
          className="flex lg:hidden items-center justify-center flex-wrap gap-5 mt-10 pt-7 border-t"
          style={{ borderColor: "rgba(0,0,0,0.07)" }}
        >
          <TrustBadge icon={<Clock className="w-4 h-4" style={{ color: "#0060b4" }} />} label="99.9% Uptime SLA" />
          <TrustBadge icon={<Headphones className="w-4 h-4" style={{ color: "#067A3A" }} />} label="24/7 Expert Support" />
          <TrustBadge icon={<Shield className="w-4 h-4" style={{ color: "#226DB4" }} />} label="ISO 27001 Secured" />
        </div>

        {/* Bottom spacer */}
        <div className="h-12 md:h-16 lg:h-20" />
      </div>

      {/* Keyframe for float effect */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-xs font-semibold text-gray-600">{label}</span>
    </div>
  );
}