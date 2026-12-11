import { useEffect, useRef, useState } from "react";
import {
  Mail, HardDrive, FileText, LayoutGrid, Video, Fingerprint,
  Plus, Download, CheckCircle2, Package, CreditCard,
  Shield, Globe, Layers, Tag,
  Send, FolderOpen, Clock, Tag as TagIcon,
} from "lucide-react";

/* ─────────────────────────────────────────────
   Accent — deep navy throughout this section
───────────────────────────────────────────── */
const N = "#0A2540";
const N_MID = "#1a3a5c";
const N_LIGHT = "rgba(10,37,64,0.07)";
const N_BORDER = "rgba(10,37,64,0.15)";

/* ─────────────────────────────────────────────
   Animation helpers (same pattern as other sections)
───────────────────────────────────────────── */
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

function scaleInStyle(visible: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "scale(1)" : "scale(0.92)",
    transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
  };
}

/* ─────────────────────────────────────────────
   Shared capability card
───────────────────────────────────────────── */
function CapCard({
  icon: Icon, label, desc, animStyle,
}: { icon: React.ElementType; label: string; desc: string; animStyle?: React.CSSProperties }) {
  return (
    <div
      className="flex items-start gap-3 p-4 rounded-xl border bg-white"
      style={{ borderColor: "#E5E7EB", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", ...animStyle }}
    >
      <span
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: N_LIGHT, border: `1px solid ${N_BORDER}` }}
      >
        <Icon style={{ width: "0.9rem", height: "0.9rem", color: N }} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-900" style={{ letterSpacing: "-0.01em" }}>{label}</p>
        <p className="text-sm text-gray-600 leading-relaxed mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Shared browser-chrome mockup wrapper
───────────────────────────────────────────── */
function BrowserChrome({
  title, statusLabel, statusColor, statusBg, children,
}: {
  title: string;
  statusLabel: string;
  statusColor: string;
  statusBg: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor: "#E5E7EB", boxShadow: "0 20px 60px rgba(10,37,64,0.10), 0 4px 16px rgba(0,0,0,0.06)" }}
    >
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b" style={{ background: "#F0F1F3", borderColor: "#E5E7EB" }}>
        <span className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-80" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-80" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400 opacity-80" />
        <span className="ml-3 text-xs text-gray-400 font-medium">{title}</span>
        <span
          className="ml-auto flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: statusBg, color: statusColor }}
        >
          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: statusColor }} />
          {statusLabel}
        </span>
      </div>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   TAB 1 — How It Works
   Before/after: plain webmail vs OfficeConnect
───────────────────────────────────────────── */
function PlainWebmailMockup() {
  const rows = [
    { from: "noreply@domain.com",  subject: "System Notification",           time: "09:14" },
    { from: "billing@provider.net", subject: "Invoice #4820 — Due Friday",   time: "Tue" },
    { from: "user@company.org",    subject: "Re: Meeting request",           time: "Mon" },
    { from: "alerts@monitor.io",   subject: "[ALERT] Disk usage above 80%",  time: "Mon" },
    { from: "hr@company.org",      subject: "Reminder: Policy review",       time: "Sun" },
  ];
  return (
    <BrowserChrome title="Existing Mail Platform" statusLabel="Connected" statusColor="#6B7280" statusBg="#F3F4F6">
      <div className="bg-white" style={{ minHeight: "230px" }}>
        {/* Bare toolbar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{ borderColor: "#F1F2F4", background: "#FAFAFA" }}>
          <span className="text-sm font-medium text-gray-500">Inbox</span>
          <span className="text-xs text-gray-400">Mail only</span>
        </div>
        {/* Plain rows — muted, no color tags */}
        <div className="divide-y" style={{ borderColor: "#F3F4F6" }}>
          {rows.map((row) => (
            <div key={row.subject} className="flex items-center gap-3 px-4 py-2.5">
              <div className="w-7 h-7 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center">
                <span className="text-[9px] font-medium text-gray-400">{row.from[0].toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 truncate">{row.from}</p>
                <p className="text-xs text-gray-700 truncate">{row.subject}</p>
              </div>
              <span className="text-[10px] text-gray-400 flex-shrink-0">{row.time}</span>
            </div>
          ))}
        </div>
        {/* Caption */}
        <div className="px-4 py-2 border-t" style={{ borderColor: "#F1F2F4" }}>
          <div className="flex gap-3">
            {["Delivery", "Storage", "Protocols"].map(l => (
              <span key={l} className="text-[10px] text-gray-400 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />{l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function OCLayerMockup() {
  const rows = [
    { initials: "AC", name: "Acme Corp",    subject: "Q3 Contract Renewal",      tag: "Follow-up", tagColor: "#DC2626", tagBg: "#FEE2E2" },
    { initials: "PD", name: "Priya Desai",  subject: "Re: Vendor Invoice",        tag: "Task",      tagColor: "#166534", tagBg: "#DCFCE7" },
    { initials: "RK", name: "Raj Kulkarni", subject: "Weekly Status Report",      tag: "Recurring", tagColor: N,         tagBg: N_LIGHT  },
  ];
  const chips = ["Document Editing", "Task Management", "Meetings", "Branded Sign-In"];
  return (
    <BrowserChrome title="OfficeConnect Layer" statusLabel="Active" statusColor="#166534" statusBg="#DCFCE7">
      <div className="bg-white" style={{ minHeight: "230px" }}>
        {/* OfficeConnect-style toolbar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{ borderColor: "#F1F2F4", background: "#FAFAFA" }}>
          <span className="text-sm font-semibold text-gray-900">Inbox</span>
          <button className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style={{ background: N }}>
            <Send style={{ width: "0.65rem", height: "0.65rem" }} />Compose
          </button>
        </div>
        {/* Rows with tags */}
        <div className="divide-y px-1" style={{ borderColor: "#F3F4F6" }}>
          {rows.map((row) => (
            <div key={row.name} className="flex items-center gap-2.5 px-3 py-2.5">
              <span className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0" style={{ background: N }}>
                {row.initials}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate">{row.name}</p>
                <p className="text-xs text-gray-500 truncate">{row.subject}</p>
              </div>
              <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: row.tagBg, color: row.tagColor }}>
                {row.tag}
              </span>
            </div>
          ))}
        </div>
        {/* Feature chips */}
        <div className="px-4 py-2.5 border-t flex flex-wrap gap-1.5" style={{ borderColor: "#F1F2F4" }}>
          {chips.map(c => (
            <span key={c} className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: N_LIGHT, color: N, border: `1px solid ${N_BORDER}` }}>
              {c}
            </span>
          ))}
        </div>
      </div>
    </BrowserChrome>
  );
}

const howItWorksCards = [
  { icon: Download,     label: "Nothing for Anyone to Install",  desc: "It's used the same way any hosted service is — sign in and go." },
  { icon: Shield,       label: "The Backend Stays Yours",        desc: "Delivery, storage, and protocols are untouched." },
  { icon: Layers,       label: "Fills the Real Gaps",            desc: "Adds the day-to-day tools a bare mail platform doesn't have." },
  { icon: Tag,          label: "Carries Your Name",              desc: "Customers see your brand at every touchpoint, not a third party's." },
];

function Tab1Content({ sv }: { sv: boolean }) {
  return (
    <div className="space-y-8">
      {/* Body */}
      <div className="max-w-2xl" style={revealStyle(sv, 0)}>
        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: N, letterSpacing: "0.12em" }}>
          One Backend. One New Layer.
        </p>
        <p className="text-base text-gray-700 leading-relaxed">
          Most mail platforms handle delivery well but stop there — no real document editing, no task tracking, no built-in meetings. Rather than replace what's already working, OfficeConnect sits on top of it as a single additional layer, so customers get the tools they're missing without anyone touching the mail itself.
        </p>
      </div>

      {/* Before / after diagram */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-center" style={revealStyle(sv, 0.08)}>
        <div className="min-w-0 overflow-hidden">
          <PlainWebmailMockup />
        </div>
        <div
          className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full mx-auto"
          style={{ background: N_LIGHT, border: `1px solid ${N_BORDER}` }}
        >
          <Plus style={{ width: "1.1rem", height: "1.1rem", color: N }} />
        </div>
        <div className="min-w-0 overflow-hidden">
          <OCLayerMockup />
        </div>
      </div>

      {/* Supporting cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {howItWorksCards.map((item, i) => (
          <CapCard key={item.label} icon={item.icon} label={item.label} desc={item.desc} animStyle={scaleInStyle(sv, 0.15 + i * 0.07)} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TAB 2 — What's Included (existing, recolored)
───────────────────────────────────────────── */
const bundledProducts = [
  { icon: Mail,        label: "Business Mail",           desc: "Modern email built into OfficeConnect — snooze, schedule, label, and convert messages into action." },
  { icon: HardDrive,   label: "OfficeDrive",             desc: "Secure file storage and sharing — set exactly who can view, edit, or download and for how long." },
  { icon: FileText,    label: "Docs / Sheets / Slides",  desc: "Collaborate on supported documents directly in the browser without extra installs." },
  { icon: LayoutGrid,  label: "WorkHub",                 desc: "Projects, tasks, and priorities in one place — turn any email into a task and track it to delivery." },
  { icon: Video,       label: "Meetings",                desc: "Browser-based video conferencing — instant or scheduled, no downloads required for guests." },
  { icon: Fingerprint, label: "<Your Brand> ID",         desc: "Authentication, access, and governance centralized into one secure, white-labeled identity platform." },
];

function WhiteLabelMockup() {
  const [swapped, setSwapped] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSwapped(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <BrowserChrome title="White-Label Sign-In Preview" statusLabel="Preview" statusColor={N} statusBg={N_LIGHT}>
      <div className="bg-white p-6">
        <div className="w-full max-w-xs mx-auto">
          {/* Logo swap */}
          <div className="flex items-center justify-center mb-5 h-12 relative">
            <div
              className="absolute inset-0 flex items-center justify-center transition-all duration-500"
              style={{ opacity: swapped ? 0 : 1, transform: swapped ? "translateY(-8px)" : "translateY(0)" }}
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg border" style={{ borderColor: "#E5E7EB", background: "#F9FAFB" }}>
                <div className="w-5 h-5 rounded bg-gray-300" />
                <span className="text-xs font-semibold text-gray-400">Generic Logo</span>
              </div>
            </div>
            <div
              className="absolute inset-0 flex items-center justify-center transition-all duration-500"
              style={{ opacity: swapped ? 1 : 0, transform: swapped ? "translateY(0)" : "translateY(8px)" }}
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg border" style={{ borderColor: N_BORDER, background: N_LIGHT }}>
                <div className="w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold text-white" style={{ background: N }}>YB</div>
                <span className="text-xs font-semibold" style={{ color: N }}>Your Brand</span>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-gray-400 mb-4">Sign in to your workspace</p>
          <div className="space-y-2">
            <div className="h-8 rounded-lg border bg-gray-50" style={{ borderColor: "#E5E7EB" }} />
            <div className="h-8 rounded-lg border bg-gray-50" style={{ borderColor: "#E5E7EB" }} />
            <div
              className="h-8 rounded-lg flex items-center justify-center text-xs font-semibold text-white transition-colors duration-500"
              style={{ background: N }}
            >
              {swapped ? "Sign in to Your Brand" : "Sign in"}
            </div>
          </div>
          <p className="text-center text-[10px] text-gray-300 mt-3">Powered by your infrastructure</p>
        </div>
      </div>
    </BrowserChrome>
  );
}

function Tab2Content({ sv }: { sv: boolean }) {
  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-5 gap-8 lg:gap-14 items-start">
        <div className="lg:col-span-3 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: N, letterSpacing: "0.12em" }}>Six Products, One Layer.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {bundledProducts.map((item, i) => (
              <CapCard key={item.label} icon={item.icon} label={item.label} desc={item.desc} animStyle={scaleInStyle(sv, 0.05 + i * 0.06)} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 min-w-0 overflow-hidden" style={revealStyle(sv, 0.1)}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: N, letterSpacing: "0.12em" }}>Your Brand on Sign-in</p>
          <WhiteLabelMockup />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TAB 3 — Why Not Migrate
───────────────────────────────────────────── */
function MigrationComparisonDiagram() {
  return (
    <div
      className="rounded-2xl border p-5"
      style={{ borderColor: "#E5E7EB", background: "#FAFAFA", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
    >
      <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: N, letterSpacing: "0.12em" }}>Two Approaches</p>
      <div className="space-y-4">
        {/* Full migration row — muted/less desirable */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-gray-500">Full mailbox migration</span>
            <span className="text-[10px] text-gray-400 font-medium">Months of risk</span>
          </div>
          <div className="relative h-7 rounded-lg overflow-hidden" style={{ background: "#F1F2F4", border: "1px solid #E5E7EB" }}>
            <div
              className="absolute inset-y-0 left-0 rounded-lg flex items-center px-3"
              style={{ width: "88%", background: "#D1D5DB" }}
            >
              <span className="text-[10px] font-medium text-gray-500 truncate">Cutover · downtime risk · re-provisioning · retraining</span>
            </div>
          </div>
        </div>
        {/* Short integration row — preferred, navy */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold" style={{ color: N }}>Scoped integration on top</span>
            <span className="text-[10px] font-semibold" style={{ color: N }}>Days, not months</span>
          </div>
          <div className="relative h-7 rounded-lg overflow-hidden" style={{ background: N_LIGHT, border: `1px solid ${N_BORDER}` }}>
            <div
              className="absolute inset-y-0 left-0 rounded-lg flex items-center px-3"
              style={{ width: "32%", background: N }}
            >
              <span className="text-[10px] font-semibold text-white truncate">Connect &amp; go</span>
            </div>
          </div>
        </div>
      </div>
      <p className="text-[11px] text-gray-400 mt-4">No existing mailboxes are moved. Everything stays exactly where it already lives.</p>
    </div>
  );
}

function Tab3Content({ sv }: { sv: boolean }) {
  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-5 gap-8 lg:gap-14 items-start">
        <div className="lg:col-span-3 min-w-0 space-y-6">
          <div style={revealStyle(sv, 0)}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: N, letterSpacing: "0.12em" }}>
              Moving Mailboxes Is the Hard Part. So We Don't.
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              Shifting tens of thousands of existing mailboxes onto a new system is slow, risky, and hard to justify — which is exactly why it isn't required here. Everything stays where it already lives, and the new layer is connected on top through a short, scoped integration instead of a long migration project.
            </p>
          </div>
          <div style={scaleInStyle(sv, 0.12)}>
            <CapCard
              icon={CheckCircle2}
              label="No Cutover Risk"
              desc="Because nothing is being moved, there's no window where mail service is interrupted for existing customers."
            />
          </div>
        </div>
        <div className="lg:col-span-2 min-w-0" style={revealStyle(sv, 0.1)}>
          <MigrationComparisonDiagram />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TAB 4 — How We Deploy
───────────────────────────────────────────── */
function Tab4Content({ sv }: { sv: boolean }) {
  return (
    <div className="space-y-8">
      <div className="max-w-2xl" style={revealStyle(sv, 0)}>
        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: N, letterSpacing: "0.12em" }}>
          Fits However You Run Your Infrastructure.
        </p>
        <p className="text-base text-gray-700 leading-relaxed">
          Some partners prefer we operate the layer entirely on their behalf. Larger operators running their own data centers typically prefer it deployed directly onto their own infrastructure instead — either way, setup and ongoing support come from the same team.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            icon: Globe,
            label: "We Operate It",
            desc: "The layer runs on infrastructure we manage, so there's nothing new for your team to maintain.",
            delay: 0.1,
          },
          {
            icon: Server,
            label: "Deployed on Your Infrastructure",
            desc: "For partners with their own data centers, the same layer installs directly onto infrastructure you already control, with setup and support handled by us.",
            delay: 0.18,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="p-5 rounded-xl border bg-white"
            style={{ borderColor: "#E5E7EB", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", ...scaleInStyle(sv, item.delay) }}
          >
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
              style={{ background: N_LIGHT, border: `1px solid ${N_BORDER}` }}
            >
              <item.icon style={{ width: "1rem", height: "1rem", color: N }} />
            </span>
            <p className="text-sm font-semibold text-gray-900 mb-1.5" style={{ letterSpacing: "-0.01em" }}>{item.label}</p>
            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Tab panel with crossfade
───────────────────────────────────────────── */
type TabId = "how" | "included" | "migrate" | "deploy";

const TABS: { id: TabId; label: string }[] = [
  { id: "how",      label: "How It Works" },
  { id: "included", label: "What's Included" },
  { id: "migrate",  label: "Why Not Migrate" },
  { id: "deploy",   label: "How We Deploy" },
];

function TabPanel({ activeTab, sv }: { activeTab: TabId; sv: boolean }) {
  const [rendered, setRendered] = useState<TabId>(activeTab);
  const [fading, setFading] = useState(false);
  const pending = useRef<TabId>(activeTab);

  useEffect(() => {
    if (activeTab === rendered) return;
    pending.current = activeTab;
    setFading(true);
    const t = setTimeout(() => { setRendered(pending.current); setFading(false); }, 220);
    return () => clearTimeout(t);
  }, [activeTab, rendered]);

  return (
    <div style={{ opacity: fading ? 0 : 1, transition: "opacity 0.22s ease" }}>
      {rendered === "how"      && <Tab1Content sv={sv} />}
      {rendered === "included" && <Tab2Content sv={sv} />}
      {rendered === "migrate"  && <Tab3Content sv={sv} />}
      {rendered === "deploy"   && <Tab4Content sv={sv} />}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Stat band
───────────────────────────────────────────── */
const stats = [
  { value: "One",   label: "additional layer per platform, covering every existing customer on it." },
  { value: "Zero",  label: "mailboxes moved. Everything stays exactly where it already lives." },
  { value: "Yours", label: "infrastructure, customers, and brand — start to finish." },
];

/* ─────────────────────────────────────────────
   Main export
───────────────────────────────────────────── */
// Needed for the deploy tab card
function Server({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={style}>
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  );
}

interface ResellersPartnersSectionProps {
  onNavigate?: (page: string) => void;
}

export function ResellersPartnersSection({ onNavigate }: ResellersPartnersSectionProps) {
  const header = useInView();
  const tabBar = useInView(0.06);
  const statsRow = useInView(0.1);
  const cta = useInView(0.08);
  const [activeTab, setActiveTab] = useState<TabId>("how");

  return (
    <section
      id="resellers-partners"
      className="relative overflow-hidden bg-white"
      style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
    >
      <div style={{ paddingTop: "clamp(4rem, 8vw, 6.5rem)", paddingBottom: "clamp(4rem, 8vw, 6.5rem)" }}>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

          {/* ── Section header — two-line eyebrow signals new zone ── */}
          <div className="max-w-3xl mb-10 md:mb-12" ref={header.ref} style={revealStyle(header.visible)}>
            {/* Primary eyebrow — large, extra-bold, wide-tracked; ~2× the scale of other section eyebrows */}
            <p
              className="font-extrabold uppercase"
              style={{
                color: N,
                fontSize: "clamp(1rem, 1.8vw, 1.25rem)",
                letterSpacing: "0.18em",
                lineHeight: 1.2,
                marginBottom: "0.45rem",
              }}
            >
              For Resellers &amp; Partners
            </p>
            <h2
              className="font-bold text-gray-900 mb-4"
              style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
            >
              Give Your Platform the Features{" "}
              <span style={{ color: N }}>Your Customers Already Expect.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}>
              Your mail platform keeps running exactly as it does today. OfficeConnect adds the missing layer on top — no mailbox migration, no disruption to what's already working.
            </p>
          </div>

          {/* ── Tab bar ── */}
          <div className="mb-8 md:mb-10" ref={tabBar.ref} style={revealStyle(tabBar.visible, 0.05)}>
            <div
              className="flex gap-2 overflow-x-auto"
              style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" as React.CSSProperties["WebkitOverflowScrolling"], paddingBottom: "2px" }}
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="flex-shrink-0 text-sm font-semibold px-4 py-2 rounded-full border transition-all duration-200"
                    style={{
                      background: active ? N : "white",
                      color: active ? "white" : N,
                      borderColor: active ? N : N_BORDER,
                      boxShadow: active ? `0 2px 8px rgba(10,37,64,0.25)` : "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Tab panel ── */}
          <TabPanel activeTab={activeTab} sv={header.visible} />

          {/* ── Stat band ── */}
          <div
            ref={statsRow.ref}
            className="mt-10 md:mt-14 rounded-2xl border p-6 md:p-8"
            style={{ background: N_LIGHT, borderColor: N_BORDER, ...revealStyle(statsRow.visible, 0.05) }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {stats.map((stat, i) => (
                <div key={stat.value} className="text-center sm:text-left" style={revealStyle(statsRow.visible, 0.1 + i * 0.08)}>
                  <p
                    className="font-bold mb-2"
                    style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: N, letterSpacing: "-0.03em", lineHeight: 1 }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── CTA ── */}
          <div
            ref={cta.ref}
            className="mt-6 rounded-2xl border p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            style={{ background: "rgba(10,37,64,0.03)", borderColor: N_BORDER, ...revealStyle(cta.visible, 0.05) }}
          >
            <p className="text-sm text-gray-600 max-w-md">
              Ready to add a collaboration layer to your hosting platform?
            </p>
            <button
              onClick={() => onNavigate?.("resellerpartner")}
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-lg text-white flex-shrink-0 transition-opacity hover:opacity-90"
              style={{ background: N }}
            >
              Request a Partner Walkthrough
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
