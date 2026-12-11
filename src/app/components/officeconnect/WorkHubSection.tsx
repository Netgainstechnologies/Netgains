import { useEffect, useRef, useState } from "react";
import {
  Mail, ListTodo, Sun, LayoutGrid, FileStack, BarChart3,
  ArrowRight, CheckCircle2,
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

function slideInStyle(visible: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateX(0)" : "translateX(-24px)",
    transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
  };
}

function scaleInStyle(visible: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "scale(1)" : "scale(0.92)",
    transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
  };
}

const useCases = ["Vendor Invoices", "Support Queues", "Customer Onboarding", "Policy Updates", "Approvals & Sign-off"];

/* ── Kanban board mockup ── */
function KanbanMockup({ visible }: { visible: boolean }) {
  const columns = [
    {
      title: "To Do",
      dot: "#9CA3AF",
      cards: [
        { title: "Design new landing page",  tag: "High",   tagColor: "#DC2626", tagBg: "#FEE2E2", initials: "AS" },
        { title: "Write API documentation",  tag: "Medium", tagColor: "#B36B00", tagBg: "#FDF4E3", initials: "RK" },
      ],
    },
    {
      title: "In Progress",
      dot: "#0060B4",
      cards: [
        { title: "Integrate payment gateway", tag: "High",   tagColor: "#DC2626", tagBg: "#FEE2E2", initials: "PD" },
        { title: "User research sessions",    tag: "Medium", tagColor: "#B36B00", tagBg: "#FDF4E3", initials: "MV" },
      ],
    },
    {
      title: "Done",
      dot: "#16A34A",
      cards: [
        { title: "Onboarding email flow", tag: "Low", tagColor: "#166534", tagBg: "#DCFCE7", initials: "AK" },
      ],
    },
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
        <span className="ml-3 text-xs text-gray-400 font-medium">WorkHub — Project Board</span>
        <span className="ml-auto flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "#dcfce7", color: "#166534" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Live
        </span>
      </div>

      <div className="bg-white p-4 flex gap-3 overflow-x-auto" style={{ minHeight: "300px" }}>
        {columns.map((col, colIndex) => (
          <div
            key={col.title}
            className="flex-1 min-w-[140px]"
            style={slideInStyle(visible, 0.1 + colIndex * 0.15)}
          >
            <div className="flex items-center gap-2 mb-3 px-1">
              <span className="w-2 h-2 rounded-full" style={{ background: col.dot }} />
              <span className="text-xs font-semibold text-gray-700">{col.title}</span>
              <span className="text-[10px] text-gray-400 ml-auto">{col.cards.length}</span>
            </div>
            <div className="space-y-2">
              {col.cards.map((card) => (
                <div
                  key={card.title}
                  className="p-2.5 rounded-xl"
                  style={{ background: "#F9FAFB", border: "1px solid #F1F2F4" }}
                >
                  <p className="text-xs font-medium text-gray-900 mb-2 leading-snug">{card.title}</p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: card.tagBg, color: card.tagColor }}
                    >
                      {card.tag}
                    </span>
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                      style={{ background: "#0060B4" }}
                    >
                      {card.initials}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkHubSection() {
  const header = useInView();
  const main = useInView(0.06);
  const flowRow = useInView(0.1);

  return (
    <section
      id="workhub"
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
            WorkHub
          </p>
          <h2
            className="font-bold text-gray-900 mb-4 md:mb-5"
            style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
          >
            Manage Work.{" "}
            <span style={{ color: "#0060B4" }}>Deliver Results.</span>
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}>
            Projects, tasks, and priorities in one place. Turn any email into a task and track it from first message to final sign-off.
          </p>
        </div>

        {/* ── Kanban left, capabilities right ── */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-14 items-start mb-10 md:mb-14 lg:mb-16" ref={main.ref}>

          {/* Kanban mockup */}
          <div className="lg:col-span-3 min-w-0 overflow-hidden" style={revealStyle(main.visible, 0)}>
            <KanbanMockup visible={main.visible} />
          </div>

          {/* Capability grid — single column on mobile/sm, 2-col from sm up */}
          <div className="lg:col-span-2 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#0060B4", letterSpacing: "0.12em" }}>
              Key Capabilities
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: Mail,       label: "Email to Task",      desc: "Turn any email into a trackable task instantly." },
                { icon: ListTodo,   label: "Projects & Subtasks", desc: "Break work down into clear, manageable steps." },
                { icon: Sun,        label: "My Day",             desc: "A prioritized view of your most important work." },
                { icon: LayoutGrid, label: "Kanban & List Views", desc: "Switch between visual boards and structured lists." },
                { icon: FileStack,  label: "Templates & Standups",       desc: "Standardize repeatable work with templates, and keep the team's daily rhythm with built-in standups." },
                { icon: BarChart3,  label: "Portfolio & Time Tracking",  desc: "See active work, overdue tasks, and status across the whole portfolio, with time tracked against it." },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl border bg-white"
                  style={{
                    borderColor: "#E5E7EB",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                    ...scaleInStyle(main.visible, 0.1 + i * 0.06),
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mb-2.5"
                    style={{ background: "rgba(0,96,180,0.07)", border: "1px solid rgba(0,96,180,0.12)" }}
                  >
                    <item.icon style={{ width: "0.9rem", height: "0.9rem", color: "#0060B4" }} />
                  </span>
                  <p className="text-sm font-semibold text-gray-900 mb-0.5" style={{ letterSpacing: "-0.01em" }}>{item.label}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Email-to-task workflow strip ── */}
        <div
          ref={flowRow.ref}
          className="rounded-2xl border p-6 md:p-8"
          style={{ background: "#F6FAFE", borderColor: "#B8D7F2", ...revealStyle(flowRow.visible, 0.05) }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#0060B4", letterSpacing: "0.12em" }}>
            From Inbox to Delivery
          </p>

          {/* Workflow steps */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {["Email", "Convert to Task", "Assign", "Track Progress"].map((step, i, arr) => (
              <div key={step} className="flex items-center gap-2">
                <span
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white"
                  style={{ border: "1px solid #B8D7F2", color: "#0060B4" }}
                >
                  {step}
                </span>
                {i < arr.length - 1 && (
                  <ArrowRight style={{ width: "0.8rem", height: "0.8rem", color: "#0060B4" }} />
                )}
              </div>
            ))}
          </div>

          {/* Use cases */}
          <div className="flex flex-wrap gap-3 pt-5 border-t" style={{ borderColor: "#B8D7F2" }}>
            {useCases.map((useCase) => (
              <span key={useCase} className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
                <CheckCircle2 style={{ width: "1rem", height: "1rem", color: "#0060B4", flexShrink: 0 }} />
                {useCase}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
