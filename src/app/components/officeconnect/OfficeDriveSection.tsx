import { useEffect, useRef, useState } from "react";
import {
  Lock, Clock, Eye, PencilLine, FolderOpen,
  Settings2, History, CheckCircle2, FileText, Image as ImageIcon, File,
  Zap, EyeOff, Fingerprint,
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

const bestFor = ["HR", "Finance", "Legal", "IT Teams"];

/* ── File browser UI mockup ── */
function DriveMockup() {
  const files = [
    { icon: FileText,  color: "#DC2626", bg: "#FEE2E2", name: "Q3 Financial Report.pdf",     tag: "Password Protected", tagColor: "#8A5300", tagBg: "#FDF4E3" },
    { icon: File,      color: "#0060B4", bg: "#E3F2FD", name: "Client Contract — Acme.docx",  tag: "Read-Only",          tagColor: "#166534", tagBg: "#DCFCE7" },
    { icon: ImageIcon, color: "#067A3A", bg: "#DCFCE7", name: "Brand Assets",                 tag: "Time-Limited",       tagColor: "#0060B4", tagBg: "#E3F2FD" },
    { icon: File,      color: "#4338CA", bg: "#EEF2FF", name: "HR Policy 2026.docx",          tag: "Department: HR",     tagColor: "#4338CA", tagBg: "#EEF2FF" },
    { icon: FileText,  color: "#DC2626", bg: "#FEE2E2", name: "Vendor Invoice — May.pdf",     tag: "Shared With Me",     tagColor: "#374151", tagBg: "#F3F4F6" },
    { icon: FileText,  color: "#8A5300", bg: "#FDF4E3", name: "Board Presentation.pptx",      tag: "One-Time View",      tagColor: "#8A5300", tagBg: "#FDF4E3" },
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
        <span className="ml-3 text-xs text-gray-400 font-medium">OfficeConnect Drive</span>
        <span
          className="ml-auto flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: "#dcfce7", color: "#166534" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Secured
        </span>
      </div>

      <div className="bg-white p-4" style={{ minHeight: "280px" }}>
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-sm font-semibold text-gray-900">My Files</span>
          <button
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white"
            style={{ background: "#0060B4" }}
          >
            <FolderOpen style={{ width: "0.7rem", height: "0.7rem" }} />
            Upload
          </button>
        </div>

        {/* File rows */}
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file.name}
              className="flex items-center gap-3 p-2.5 rounded-xl"
              style={{ background: "#F9FAFB", border: "1px solid #F1F2F4" }}
            >
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: file.bg }}
              >
                <file.icon style={{ width: "0.9rem", height: "0.9rem", color: file.color }} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate">{file.name}</p>
              </div>
              <span
                className="text-[10px] font-semibold px-2 py-1 rounded-full flex-shrink-0"
                style={{ background: file.tagBg, color: file.tagColor }}
              >
                {file.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OfficeDriveSection() {
  const header = useInView();
  const main = useInView(0.06);
  const bestForRow = useInView(0.1);

  const capabilities = [
    { icon: Lock,        label: "Password-Protected Links", desc: "Protect sensitive documents with password-secured sharing." },
    { icon: Clock,       label: "Time-Limited Access",      desc: "Automatically expire shared links after a set duration." },
    { icon: Eye,         label: "Read-Only Mode",           desc: "Let others view documents without the ability to edit." },
    { icon: Zap,         label: "One-Time View",            desc: "The link dies after the first open — a file can't be forwarded to the wrong person after the right one has seen it." },
    { icon: EyeOff,      label: "Confidential Mode",        desc: "Watermark the view and block print, copy, and download together — for a document that must be read but never kept." },
    { icon: Fingerprint, label: "Dynamic Watermark",        desc: "The viewer's own identity is stamped across the page they're reading, so even a screenshot says who took it." },
    { icon: PencilLine,  label: "In-Browser Editing",       desc: "Collaborate on supported documents directly in the browser." },
    { icon: FolderOpen,  label: "Department Folders",       desc: "Organize files by team with structured folder access." },
    { icon: Settings2,   label: "Granular Permissions",     desc: "Assign viewer, editor, and admin roles per file or folder." },
    { icon: History,     label: "Activity & Audit Trail",   desc: "Track every upload, edit, and share in real time." },
  ];

  return (
    <section
      id="office-drive"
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
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4 md:mb-5"
            style={{ color: "#0060B4", letterSpacing: "0.12em" }}
          >
            OfficeDrive
          </p>
          <h2
            className="font-bold text-gray-900 mb-4 md:mb-5"
            style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.4rem)", letterSpacing: "-0.025em", lineHeight: 1.2 }}
          >
            Share Files.{" "}
            <span style={{ color: "#0060B4" }}>Keep Control.</span>
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}>
            Every share is a decision — who, for how long, and what they can do with it. OfficeDrive makes that explicit, then keeps a record of what actually happened.
          </p>
        </div>

        {/* ── Content + mockup ── */}
        <div
          className="grid lg:grid-cols-5 gap-8 lg:gap-14 items-start mb-10 md:mb-14 lg:mb-16"
          ref={main.ref}
        >
          {/* Mockup — above feature list on mobile, right column on desktop */}
          <div
            className="order-first lg:order-last lg:col-span-3 min-w-0 w-full overflow-hidden"
            style={revealStyle(main.visible, 0.05)}
          >
            <DriveMockup />
          </div>

          {/* Feature highlights — below mockup on mobile, left column on desktop */}
          <div
            className="order-last lg:order-first lg:col-span-2 min-w-0 w-full"
            style={revealStyle(main.visible, 0)}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ color: "#0060B4", letterSpacing: "0.12em" }}
            >
              Key Capabilities
            </p>

            {/* 2-col grid on sm/md reduces height; 1-col inside the narrow lg column */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {capabilities.map((item, i) => (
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
                    <p className="text-sm font-semibold text-gray-900" style={{ letterSpacing: "-0.01em" }}>
                      {item.label}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Callout note */}
            <div
              className="mt-4 rounded-xl border p-4"
              style={{
                background: "#F6FAFE",
                borderColor: "#B8D7F2",
                ...revealStyle(main.visible, 0.06 + capabilities.length * 0.04),
              }}
            >
              <p className="text-sm text-gray-600 leading-relaxed">
                <span className="font-semibold text-gray-800">Genuinely ours:</span>{" "}
                most mail platforms handle file storage per-user with no real concept of a shared department folder. This folder structure, its access model, and its audit trail are built by OfficeConnect on top.
              </p>
            </div>
          </div>
        </div>

        {/* ── Best for ── */}
        <div
          ref={bestForRow.ref}
          className="rounded-2xl border p-6 md:p-8"
          style={{ background: "#F6FAFE", borderColor: "#B8D7F2", ...revealStyle(bestForRow.visible, 0.05) }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ color: "#0060B4", letterSpacing: "0.12em" }}
          >
            Best For
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {bestFor.map((b, i) => (
              <div
                key={b}
                className="flex items-center gap-2.5"
                style={revealStyle(bestForRow.visible, 0.08 + i * 0.05)}
              >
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
