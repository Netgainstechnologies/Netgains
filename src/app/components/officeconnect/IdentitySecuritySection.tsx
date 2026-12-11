import { useEffect, useRef, useState } from "react";
import {
  Building2, KeyRound, Fingerprint, Link2, Settings2, History,
  Users, Activity, ShieldCheck, AlertTriangle, Sparkles,
} from "lucide-react";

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

/* Count-up animation — unique to this section */
function useCountUp(target: number, visible: boolean, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start: number | null = null;
    let frame: number;
    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setValue(target * progress);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [visible, target, duration]);
  return value;
}

const capabilities = [
  { icon: Building2,   label: "AD / LDAP Integration",         desc: "Connect your existing directory for centralized authentication." },
  { icon: KeyRound,    label: "OIDC / OAuth2 SSO",              desc: "Modern single sign-on standards, ready out of the box." },
  { icon: Fingerprint, label: "Built-in NetGains IdP",          desc: "A ready-to-use identity provider — no extra setup required." },
  { icon: Link2,       label: "Connect Customer Apps via IdP",  desc: "Extend the same identity layer to your own applications." },
  { icon: Settings2,   label: "Granular Access Controls",       desc: "Define precisely who can access what, down to the file." },
  { icon: History,     label: "Audit Trails & Governance",      desc: "A complete, tamper-evident record of every access event." },
];

const auditEvents = [
  { text: "MFA enforced for all users", time: "Just now" },
  { text: "New SSO login — Priya D. (Mumbai)", time: "2 min ago" },
  { text: "Session policy updated by Admin", time: "14 min ago" },
  { text: "New device verified — Raj K. (Bangalore)", time: "1 hr ago" },
  { text: "Access policy review completed", time: "3 hrs ago" },
];

export function IdentitySecuritySection() {
  const header = useInView();
  const statsRow = useInView(0.1);
  const main = useInView(0.06);
  const banner = useInView(0.1);

  const totalUsers = useCountUp(2847, statsRow.visible);
  const activeSessions = useCountUp(1203, statsRow.visible);
  const ssoRate = useCountUp(98.2, statsRow.visible);
  const policyAlerts = useCountUp(0, statsRow.visible);

  return (
    <section
      id="identity-security"
      className="relative overflow-hidden"
      style={{
        background: "#0B1220",
        paddingTop: "clamp(2.75rem, 5vw, 4.5rem)",
        paddingBottom: "clamp(2.75rem, 5vw, 4.5rem)",
      }}
    >
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* ── Section header ── */}
        <div className="max-w-2xl mb-12 md:mb-14 mx-auto text-center" ref={header.ref} style={revealStyle(header.visible)}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#5B9FE0", letterSpacing: "0.12em" }}>
            NetGains ID
          </p>
          <h2
            className="font-bold text-white mb-5"
            style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
          >
            One Identity.{" "}
            <span style={{ color: "#5B9FE0" }}>One Audit Trail.</span>
          </h2>
          <p className="leading-relaxed" style={{ color: "#94A3B8", fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}>
            Your existing directory, or ours — either way, one identity layer covers every login, file, and app, with a single audit trail behind it.
          </p>
        </div>

        {/* ── Animated stat row ── */}
        <div
          ref={statsRow.ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14 md:mb-16"
          style={revealStyle(statsRow.visible, 0.05)}
        >
          {[
            { icon: Users,    value: totalUsers.toLocaleString(undefined, { maximumFractionDigits: 0 }), label: "Total Users" },
            { icon: Activity, value: activeSessions.toLocaleString(undefined, { maximumFractionDigits: 0 }), label: "Active Sessions" },
            { icon: ShieldCheck, value: `${ssoRate.toFixed(1)}%`, label: "SSO Logins" },
            { icon: AlertTriangle, value: policyAlerts.toFixed(0), label: "Policy Alerts" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-5 text-center"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <stat.icon style={{ width: "1.1rem", height: "1.1rem", color: "#5B9FE0" }} className="mx-auto mb-2" />
              <p className="text-xl md:text-2xl font-bold text-white mb-0.5">{stat.value}</p>
              <p className="text-xs" style={{ color: "#94A3B8" }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* ── Capabilities left, audit log right ── */}
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start mb-14 md:mb-16" ref={main.ref}>

          {/* Left: capabilities */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-3">
            {capabilities.map((item, i) => (
              <div
                key={item.label}
                className="p-4 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  ...revealStyle(main.visible, 0.06 + i * 0.06),
                }}
              >
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mb-2.5"
                  style={{ background: "rgba(91,159,224,0.12)", border: "1px solid rgba(91,159,224,0.25)" }}
                >
                  <item.icon style={{ width: "0.9rem", height: "0.9rem", color: "#5B9FE0" }} />
                </span>
                <p className="text-sm font-semibold text-white mb-0.5" style={{ letterSpacing: "-0.01em" }}>{item.label}</p>
                <p className="text-sm leading-relaxed" style={{ color: "#B0BEC9" }}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right: live audit log mockup */}
          <div className="lg:col-span-2" style={revealStyle(main.visible, 0.1)}>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-1.5 px-4 py-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <span className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 opacity-80" />
                <span className="ml-3 text-xs font-medium" style={{ color: "#94A3B8" }}>Audit Log</span>
                <span className="ml-auto flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(22,163,74,0.15)", color: "#4ADE80" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  Live
                </span>
              </div>
              <div className="p-4 space-y-1">
                {auditEvents.map((event, i) => (
                  <div
                    key={event.text}
                    className="flex items-start gap-2.5 py-2.5"
                    style={{
                      borderBottom: i < auditEvents.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                      ...revealStyle(main.visible, 0.15 + i * 0.08),
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#5B9FE0" }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white leading-snug">{event.text}</p>
                      <p className="text-[10px] mt-0.5" style={{ color: "#64748B" }}>{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Closing brand banner ── */}
        <div
          ref={banner.ref}
          className="rounded-2xl p-6 md:p-8 text-center"
          style={{
            background: "rgba(91,159,224,0.08)",
            border: "1px solid rgba(91,159,224,0.25)",
            ...revealStyle(banner.visible, 0.05),
          }}
        >
          <Sparkles style={{ width: "1.1rem", height: "1.1rem", color: "#5B9FE0" }} className="mx-auto mb-3" />
          <p className="text-lg md:text-xl font-semibold text-white">
            Built for SMBs. <span style={{ color: "#5B9FE0" }}>Ready for the enterprise.</span>
          </p>
        </div>

      </div>
    </section>
  );
}