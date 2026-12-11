import { useEffect, useRef, useState } from "react";
import {
  Mail, Send, Clock, Tag, CheckSquare,
  FolderOpen, Users, CheckCircle2, BellRing, BadgeCheck, ShieldOff,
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

const bestFor = ["Executives", "Departments", "Shared Inboxes", "Customer-Facing Teams"];

/* ── Inbox UI mockup ── */
function MailMockup() {
  const rows = [
    { initials: "AC", name: "Acme Corp",    subject: "Q3 Contract Renewal — Signature Needed", tag: "Follow-up",  tagColor: "#DC2626", tagBg: "#FEE2E2" },
    { initials: "PD", name: "Priya Desai",  subject: "Re: Vendor Invoice — Approved",           tag: "Task",       tagColor: "#166534", tagBg: "#DCFCE7" },
    { initials: "RK", name: "Raj Kulkarni", subject: "Weekly Status Report",                    tag: "Recurring",  tagColor: "#0060B4", tagBg: "#E3F2FD" },
    { initials: "HR", name: "HR Team",      subject: "Policy Update — Review by Friday",        tag: "Snoozed",    tagColor: "#B36B00", tagBg: "#FDF4E3" },
    { initials: "MN", name: "Meera N.",     subject: "Shared Calendar — Client Onboarding",     tag: "Labeled",    tagColor: "#4338CA", tagBg: "#EEF2FF" },
    { initials: "TN", name: "Tanvi N.",     subject: "Hi — following up from the conference",   tag: "New Sender", tagColor: "#4338CA", tagBg: "#EEF2FF" },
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
        <span className="ml-3 text-xs text-gray-400 font-medium">OfficeConnect Mail</span>
        <span className="ml-auto flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "#dcfce7", color: "#166534" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Synced
        </span>
      </div>

      <div className="bg-white p-4" style={{ minHeight: "280px" }}>
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-sm font-semibold text-gray-900">Inbox</span>
          <button
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white"
            style={{ background: "#0060B4" }}
          >
            <Send style={{ width: "0.7rem", height: "0.7rem" }} />
            Compose
          </button>
        </div>

        {/* Rows */}
        <div className="space-y-2">
          {rows.map((row) => (
            <div
              key={row.name}
              className="flex items-center gap-3 p-2.5 rounded-xl"
              style={{ background: "#F9FAFB", border: "1px solid #F1F2F4" }}
            >
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: "#0060B4" }}
              >
                {row.initials}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate">{row.name}</p>
                <p className="text-xs text-gray-500 truncate">{row.subject}</p>
              </div>
              <span
                className="text-[10px] font-semibold px-2 py-1 rounded-full flex-shrink-0"
                style={{ background: row.tagBg, color: row.tagColor }}
              >
                {row.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BusinessMailSection() {
  const header = useInView();
  const main = useInView(0.06);
  const bestForRow = useInView(0.1);

  return (
    <section
      id="business-mail"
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
            Business Mail
          </p>
          <h2
            className="font-bold text-gray-900 mb-4 md:mb-5"
            style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
          >
            Mail That Chases{" "}
            <span style={{ color: "#0060B4" }}>What You'd Otherwise Forget.</span>
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}>
            Beyond snooze, scheduling, and labels, OfficeConnect keeps track of what a normal inbox doesn't — unanswered messages, quiet contacts, and unfamiliar senders.
          </p>
        </div>

        {/* ── Content + mockup ── */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-14 items-start mb-10 md:mb-14 lg:mb-16" ref={main.ref}>

          {/* Mockup — above feature list on mobile, right column on desktop */}
          <div className="order-first lg:order-last lg:col-span-3 min-w-0 w-full overflow-hidden" style={revealStyle(main.visible, 0.05)}>
            <MailMockup />
          </div>

          {/* Feature highlights — below mockup on mobile, left column on desktop */}
          <div className="order-last lg:order-first lg:col-span-2 min-w-0 w-full" style={revealStyle(main.visible, 0)}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#0060B4", letterSpacing: "0.12em" }}>
              Key Capabilities
            </p>
            {/* 2-col grid on sm/md to reduce height; 1-col inside the narrow lg column */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {[
                { icon: Clock,       label: "Snooze",                        desc: "Hide emails and have them resurface exactly when you need them." },
                { icon: Send,        label: "Scheduled & Recurring Send",    desc: "Stage a message for the right moment, or automate one that repeats on a schedule." },
                { icon: Mail,        label: "Follow-ups",                    desc: "Flag a sent message, and if nobody replies in time, it surfaces on its own — no separate reminder to set." },
                { icon: Tag,         label: "Labels",                        desc: "Categorize and prioritize with flexible, color-coded labels." },
                { icon: CheckSquare, label: "Convert to Task",               desc: "Turn any email into a trackable task in one click." },
                { icon: FolderOpen,  label: "Shared Mail Folders",           desc: "Collaborate using shared departmental mailboxes." },
                { icon: Users,       label: "Shared Contacts & Calendars",   desc: "Keep teams aligned with shared contacts and calendars." },
                { icon: BellRing,    label: "Relationship Nudges",           desc: "When an active contact goes quiet longer than expected, OfficeConnect flags it — once, without repeated nagging." },
                { icon: BadgeCheck,  label: "New Sender Badge",              desc: "Mail from someone you've never corresponded with is marked clearly, so first contact never blends in with the rest." },
                { icon: ShieldOff,   label: "Disposable Alias",              desc: "Give a signup a forwarding alias instead of your real address — disable the alias if it starts attracting spam, not your inbox." },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl border bg-white"
                  style={{
                    borderColor: "#E5E7EB",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                    ...revealStyle(main.visible, 0.06 + i * 0.04),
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

        {/* ── Best for ── */}
        <div
          ref={bestForRow.ref}
          className="rounded-2xl border p-6 md:p-8"
          style={{ background: "#F6FAFE", borderColor: "#B8D7F2", ...revealStyle(bestForRow.visible, 0.05) }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#0060B4", letterSpacing: "0.12em" }}>
            Best For
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {bestFor.map((b, i) => (
              <div key={b} className="flex items-center gap-2.5" style={revealStyle(bestForRow.visible, 0.08 + i * 0.05)}>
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
