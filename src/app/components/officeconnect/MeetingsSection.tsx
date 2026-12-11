import { useEffect, useRef, useState } from "react";
import {
  Monitor, Zap, Share2, UserPlus, CalendarCheck,
  Mic, MessageSquare, CheckCircle2, Lock,
} from "lucide-react";
import officeConnectDashboard from "@/assets/officeconnect-dashboard.png";

function useInView(threshold = 0.08) {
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
    transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
  };
}

const benefits = [
  "Faster Collaboration",
  "Reduced Travel",
  "Remote Workforce Ready",
  "Enterprise Security",
  "Simple User Experience",
  "Integrated Productivity",
];

/* ── Meeting room UI mockup ── */
function MeetingMockup() {
  const participants = [
    { initials: "PD", name: "Priya D.", active: true,  photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { initials: "RK", name: "Raj K.",   active: false, photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { initials: "AS", name: "Amit S.",  active: false, photo: "https://images.unsplash.com/photo-1705645930353-0e335311ef20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { initials: "MN", name: "Meera N.", active: false, photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
  ];

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        borderColor: "#E5E7EB",
        boxShadow: "0 20px 60px rgba(0,96,180,0.10), 0 4px 16px rgba(0,0,0,0.06)",
      }}
    >
      {/* Chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b" style={{ background: "#F0F1F3", borderColor: "#E5E7EB" }}>
        <span className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-80" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-80" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400 opacity-80" />
        <span className="ml-3 text-xs text-gray-400 font-medium">OfficeConnect Meetings</span>
        <span className="ml-auto flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "#dcfce7", color: "#166534" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Live
        </span>
      </div>

      <div className="bg-gray-900 p-4" style={{ minHeight: "280px" }}>
        {/* Main speaker */}
        <div
          className="rounded-xl overflow-hidden mb-3 relative"
          style={{
            background: "linear-gradient(135deg, #0f1f35 0%, #1a2e45 40%, #162438 70%, #0d1b2e 100%)",
            aspectRatio: "16/7",
          }}
        >
          {/* Vignette overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
            }}
          />
          <div className="absolute inset-0">
            <img
              src={officeConnectDashboard}
              alt="Screen sharing — OfficeConnect dashboard"
              className="w-full h-full object-cover object-top"
            />
          </div>
          {/* Screen share overlay hint */}
          <div className="absolute bottom-3 left-3 hidden sm:flex items-center gap-1.5 bg-black bg-opacity-50 px-2.5 py-1 rounded-lg">
            <Share2 style={{ width: "0.7rem", height: "0.7rem", color: "#60a5fa" }} />
            <span className="text-xs text-white">Screen Sharing Active</span>
          </div>
          {/* Timer */}
          <div className="absolute top-3 right-3 hidden sm:block bg-black bg-opacity-50 px-2.5 py-1 rounded-lg">
            <span className="text-xs text-white font-mono">32:17</span>
          </div>
        </div>

        {/* Participant thumbnails */}
        {(() => {
          const tileGradients = [
            "linear-gradient(150deg, #0d2a42 0%, #1a3a54 60%, #112233 100%)",
            "linear-gradient(120deg, #1a2535 0%, #243040 55%, #151e2c 100%)",
            "linear-gradient(160deg, #0f1e30 0%, #1c2d40 50%, #172538 100%)",
            "linear-gradient(130deg, #1c2438 0%, #253245 60%, #131d2e 100%)",
          ];
          return (
        <div className="grid grid-cols-4 gap-2 mb-3">
          {participants.map((p, idx) => (
            <div
              key={p.initials}
              className="rounded-lg flex flex-col items-center justify-center py-3 relative"
              style={{
                background: p.active ? "linear-gradient(150deg, rgba(0,60,120,0.55) 0%, rgba(0,96,180,0.30) 60%, rgba(0,50,100,0.50) 100%)" : tileGradients[idx],
                border: p.active ? "1.5px solid rgba(0,96,180,0.6)" : "1.5px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="w-8 h-8 rounded-full overflow-hidden mb-1 flex-shrink-0"
                style={{ border: p.active ? "1.5px solid rgba(0,150,255,0.6)" : "1.5px solid rgba(255,255,255,0.15)" }}
              >
                <img
                  src={p.photo}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[10px] text-gray-400">{p.name}</span>
            </div>
          ))}
        </div>
          );
        })()}

        {/* Controls bar — flex-wrap prevents overflow on narrow screens */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { icon: Mic,           label: "Mute",  active: true  },
            { icon: Monitor,       label: "Video", active: true  },
            { icon: Share2,        label: "Share", active: true  },
            { icon: MessageSquare, label: "Chat",  active: false },
          ].map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-colors"
              style={{
                background: active ? "rgba(0,96,180,0.25)" : "rgba(255,255,255,0.08)",
                border: `1px solid ${active ? "rgba(0,96,180,0.5)" : "rgba(255,255,255,0.10)"}`,
              }}
            >
              <Icon style={{ width: "0.9rem", height: "0.9rem", color: active ? "#60a5fa" : "#9ca3af" }} />
              <span className="text-[9px] text-gray-400">{label}</span>
            </button>
          ))}
          <button
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl"
            style={{ background: "#dc2626", border: "1px solid #b91c1c" }}
          >
            <span className="text-[9px] font-semibold text-white">End</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function MeetingsSection() {
  const header     = useInView();
  const main       = useInView(0.06);
  const benefitRow = useInView(0.1);

  const capabilities = [
    { icon: Monitor,     label: "Browser-first",      desc: "No downloads. Join from any browser on any device." },
    { icon: Zap,         label: "One-click Start",     desc: "Instant meetings or scheduled — always ready." },
    { icon: Share2,      label: "Screen Sharing",      desc: "Present anything to your participants in real time." },
    { icon: UserPlus,    label: "Secure Guest Access", desc: "Invite external users with expiring secure links." },
    { icon: CalendarCheck, label: "Calendar Sync",     desc: "Meetings appear directly in shared team calendars." },
    { icon: Lock,        label: "Same Identity",       desc: "Staff are already signed in from the rest of the workspace. Guests join as guests — explicitly, and by policy." },
  ];

  return (
    <section
      id="meetings"
      className="relative overflow-hidden bg-white"
      style={{
        paddingTop: "clamp(2.75rem, 5vw, 4.5rem)",
        paddingBottom: "clamp(2.75rem, 5vw, 4.5rem)",
        borderTop: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* ── Section header ── */}
        <div className="max-w-2xl mb-10 md:mb-14 lg:mb-16" ref={header.ref} style={revealStyle(header.visible)}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4 md:mb-5" style={{ color: "#0060B4", letterSpacing: "0.12em" }}>
            Meetings
          </p>
          <h2
            className="font-bold text-gray-900 mb-4 md:mb-5"
            style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
          >
            Meet, Collaborate and Connect{" "}
            <span style={{ color: "#0060B4" }}>From Anywhere.</span>
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}>
            Secure, browser-based video conferencing built into OfficeConnect. No downloads required — start or schedule meetings directly from your workspace.
          </p>
        </div>

        {/* ── Content + mockup ── */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-14 items-start mb-10 md:mb-14 lg:mb-16" ref={main.ref}>

          {/* Mockup — above feature list on mobile, right column on desktop */}
          <div className="order-first lg:order-last lg:col-span-3" style={revealStyle(main.visible, 0.05)}>
            <MeetingMockup />
          </div>

          {/* Feature highlights — below mockup on mobile, left column on desktop */}
          <div className="order-last lg:order-first lg:col-span-2" style={revealStyle(main.visible, 0)}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#0060B4", letterSpacing: "0.12em" }}>
              Key Capabilities
            </p>
            {/* 2-col grid on sm/md; 1-col inside the narrower lg column */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {capabilities.map((item, i) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl border bg-white"
                  style={{
                    borderColor: "#E5E7EB",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                    ...revealStyle(main.visible, 0.06 + i * 0.06),
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,96,180,0.07)", border: "1px solid rgba(0,96,180,0.12)" }}
                  >
                    <item.icon style={{ width: "0.9rem", height: "0.9rem", color: "#0060B4" }} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900" style={{ letterSpacing: "-0.01em" }}>{item.label}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Business benefits ── */}
        <div
          ref={benefitRow.ref}
          className="rounded-2xl border p-6 md:p-8"
          style={{ background: "#F6FAFE", borderColor: "#B8D7F2", ...revealStyle(benefitRow.visible, 0.05) }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#0060B4", letterSpacing: "0.12em" }}>
            Business Benefits
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {benefits.map((b, i) => (
              <div key={b} className="flex items-center gap-2.5" style={revealStyle(benefitRow.visible, 0.08 + i * 0.05)}>
                <CheckCircle2 style={{ width: "1rem", height: "1rem", color: "#0060B4", flexShrink: 0 }} />
                <span className="text-sm font-medium text-gray-700">{b}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
