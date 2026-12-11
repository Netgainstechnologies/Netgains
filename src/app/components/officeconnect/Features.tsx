import { Card } from "../ui/card";
import { Mail, Lock, ListChecks, Video, ShieldCheck, CheckCircle2, FileText } from "lucide-react";

export function OfficeConnectFeatures() {
  return (
    <section id="features" className="py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Ambient background accents */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,96,180,0.06) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(8,153,73,0.05) 0%, transparent 70%)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 md:mb-12">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border mb-4"
              style={{ background: "rgba(0,96,180,0.07)", borderColor: "rgba(0,96,180,0.2)", color: "#0060b4", letterSpacing: "0.06em" }}
            >
              ONE PLATFORM, SIX PILLARS
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900"
              style={{ letterSpacing: "-0.02em" }}
            >
              Everything Your Business Runs On
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Bring communication, files, documents, work, meetings, and identity together in one secure workspace.
            </p>
          </div>

          {/* Value strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-14 md:mb-16">
            {["Six products, one subscription", "One identity, one permissions model", "Zero of your data leaves India"].map(
              (item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border shadow-sm"
                  style={{ background: "#ffffff", borderColor: "rgba(0,96,180,0.25)", color: "#0060b4" }}
                >
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  {item}
                </span>
              )
            )}
          </div>

          {/* Bento grid of six pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 md:gap-6">

            {/* Business Mail — flagship, largest tile */}
            <Card
              className="lg:col-span-7 relative p-7 md:p-10 border-2 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{
                borderColor: "#0060b4",
                boxShadow: "0 20px 50px rgba(0,96,180,0.15), 0 4px 14px rgba(0,0,0,0.06)",
                animationDelay: "0ms",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(0,96,180,0.1) 0%, transparent 70%)" }}
              />
              <div className="relative flex items-start justify-between mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{ background: "#0060b4" }}
                >
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: "rgba(0,96,180,0.1)", color: "#0060b4" }}
                >
                  Core Platform
                </span>
              </div>
              <h3 className="relative text-2xl md:text-3xl font-bold text-gray-900 mb-2">Business Mail</h3>
              <p className="relative text-gray-600 text-sm md:text-base mb-6 leading-relaxed max-w-xl">
                Focused inbox with snooze, scheduled and recurring send, follow-ups, labels, and VIP senders — plus shared folders, contacts, and calendars for teams that run on their inbox.
              </p>
              <div className="relative flex flex-wrap gap-2 mb-6">
                {["Snooze", "Scheduled & Recurring Send", "Follow-ups", "Labels & VIP", "Convert to Task", "Shared Folders, Contacts & Calendars"].map((feature) => (
                  <span
                    key={feature}
                    className="text-xs md:text-sm font-medium px-3 py-1.5 rounded-lg border"
                    style={{ background: "rgba(0,96,180,0.06)", borderColor: "rgba(0,96,180,0.18)", color: "#004d94" }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <p className="relative text-xs md:text-sm text-gray-500 font-medium pt-4 border-t border-gray-100">
                Best for: executives, departments, shared inboxes, and customer-facing teams
              </p>
            </Card>

            {/* OfficeDrive */}
            <Card
              className="lg:col-span-5 relative p-7 md:p-10 border-2 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{
                borderColor: "rgba(0,96,180,0.22)",
                boxShadow: "0 14px 32px rgba(0,96,180,0.08), 0 4px 14px rgba(0,0,0,0.06)",
                animationDelay: "100ms",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(0,96,180,0.08) 0%, transparent 70%)" }}
              />
              <div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg mb-5"
                style={{ background: "#0a74d1" }}
              >
                <Lock className="w-7 h-7 text-white" />
              </div>
              <h3 className="relative text-2xl md:text-3xl font-bold text-gray-900 mb-2">OfficeDrive</h3>
              <p className="relative text-gray-600 text-sm md:text-base mb-6 leading-relaxed">
                Every file share is a decision — who, for how long, and what they can do with it. OfficeDrive makes that explicit, then records what actually happened.
              </p>
              <div className="relative flex flex-wrap gap-2 mb-6">
                {["Password-Protected Sharing", "Time-Limited Access", "Read-Only", "Prohibit Download", "Access After Verification", "Open in the Editor"].map((feature) => (
                  <span
                    key={feature}
                    className="text-xs md:text-sm font-medium px-3 py-1.5 rounded-lg border"
                    style={{ background: "rgba(0,96,180,0.06)", borderColor: "rgba(0,96,180,0.18)", color: "#0060b4" }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <p className="relative text-xs md:text-sm text-gray-500 font-medium pt-4 border-t border-gray-100">
                Best for: HR, Finance, Legal, IT, and Operations teams
              </p>
            </Card>

            {/* WorkHub */}
            <Card
              className="lg:col-span-3 relative p-6 md:p-8 border-2 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{
                borderColor: "rgba(0,96,180,0.22)",
                boxShadow: "0 14px 32px rgba(0,96,180,0.08), 0 4px 14px rgba(0,0,0,0.06)",
                animationDelay: "200ms",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg mb-5"
                style={{ background: "#0a74d1" }}
              >
                <ListChecks className="w-6 h-6 text-white" />
              </div>
              <h3 className="relative text-xl md:text-2xl font-bold text-gray-900 mb-2">WorkHub</h3>
              <p className="relative text-gray-600 text-sm md:text-base mb-5 leading-relaxed">
                Turn email into accountable work — projects, tasks and subtasks, My Day, and Kanban or list views, all in one connected workspace.
              </p>
              <div className="relative flex flex-wrap gap-2">
                {["Email to Task", "Projects & Subtasks", "My Day", "Kanban & List Views", "Templates & Standups", "Time Tracking"].map(
                  (feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium px-2.5 py-1.5 rounded-lg border"
                      style={{ background: "rgba(0,96,180,0.06)", borderColor: "rgba(0,96,180,0.18)", color: "#0060b4" }}
                    >
                      {feature}
                    </span>
                  )
                )}
              </div>
            </Card>

            {/* Meetings */}
            <Card
              className="lg:col-span-3 relative p-6 md:p-8 border-2 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{
                borderColor: "rgba(0,96,180,0.22)",
                boxShadow: "0 14px 32px rgba(0,96,180,0.08), 0 4px 14px rgba(0,0,0,0.06)",
                animationDelay: "300ms",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg mb-5"
                style={{ background: "#0a74d1" }}
              >
                <Video className="w-6 h-6 text-white" />
              </div>
              <h3 className="relative text-xl md:text-2xl font-bold text-gray-900 mb-2">Meetings</h3>
              <p className="relative text-gray-600 text-sm md:text-base mb-5 leading-relaxed">
                Browser-based video meetings with screen sharing and guest links — guests join with no account and nothing to install.
              </p>
              <div className="relative flex flex-wrap gap-2">
                {["Browser-Based Join", "Guest Links", "Screen Sharing", "Start in One Click", "Calendar-Friendly", "Same Identity for Staff"].map(
                  (feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium px-2.5 py-1.5 rounded-lg border"
                      style={{ background: "rgba(0,96,180,0.06)", borderColor: "rgba(0,96,180,0.18)", color: "#0060b4" }}
                    >
                      {feature}
                    </span>
                  )
                )}
              </div>
            </Card>

            {/* Docs, Sheets & Slides — new sixth pillar */}
            <Card
              className="lg:col-span-3 relative p-6 md:p-8 border-2 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{
                borderColor: "rgba(0,96,180,0.22)",
                boxShadow: "0 14px 32px rgba(0,96,180,0.08), 0 4px 14px rgba(0,0,0,0.06)",
                animationDelay: "400ms",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg mb-5"
                style={{ background: "#0a74d1" }}
              >
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="relative text-xl md:text-2xl font-bold text-gray-900 mb-2">Docs, Sheets &amp; Slides</h3>
              <p className="relative text-gray-600 text-sm md:text-base mb-5 leading-relaxed">
                Open, edit, and save Word, Excel, and PowerPoint files directly in the browser — no downloads, no desktop suite.
              </p>
              <div className="relative flex flex-wrap gap-2">
                {["Documents (.docx)", "Spreadsheets (.xlsx)", "Presentations (.pptx)", "Open Straight From Mail", "Read-Only, Then Edit a Copy"].map(
                  (feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium px-2.5 py-1.5 rounded-lg border"
                      style={{ background: "rgba(0,96,180,0.06)", borderColor: "rgba(0,96,180,0.18)", color: "#0060b4" }}
                    >
                      {feature}
                    </span>
                  )
                )}
              </div>
            </Card>

            {/* NetGains ID */}
            <Card
              className="lg:col-span-3 relative p-6 md:p-8 border-2 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{
                borderColor: "rgba(0,96,180,0.22)",
                boxShadow: "0 14px 32px rgba(0,96,180,0.08), 0 4px 14px rgba(0,0,0,0.06)",
                animationDelay: "500ms",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg mb-5"
                style={{ background: "#0a74d1" }}
              >
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="relative text-xl md:text-2xl font-bold text-gray-900 mb-2">NetGains ID</h3>
              <p className="relative text-gray-600 text-sm md:text-base mb-5 leading-relaxed">
                One identity across the workspace — your existing directory or ours, two-factor authentication, granular permissions, and a single audit trail.
              </p>
              <div className="relative flex flex-wrap gap-2">
                {["Use Your Existing Directory", "Or Use Ours", "Two-Factor Authentication", "Extend SSO to Your Apps", "Granular Access Control", "Audit & Governance"].map((feature) => (
                  <span
                    key={feature}
                    className="text-xs font-medium px-2.5 py-1.5 rounded-lg border"
                    style={{ background: "rgba(0,96,180,0.06)", borderColor: "rgba(0,96,180,0.18)", color: "#0060b4" }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </Card>

          </div>

          {/* Closing brand line */}
          <div
            className="mt-12 md:mt-16 text-center animate-fade-in-up"
            style={{ animationDelay: "600ms", opacity: 0, animationFillMode: "forwards" }}
          >
            <p className="text-lg md:text-xl font-semibold text-gray-900">
              Built for SMBs. <span style={{ color: "#0060b4" }}>Ready for the enterprise.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
