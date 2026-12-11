import { Card } from "../ui/card";
import { CheckCircle2, Mail, Cloud, Sparkles, Server, MonitorCheck, Building2 } from "lucide-react";

export function OfficeConnectIntegrations() {
  const mailClients = [
    "Outlook (Windows)",
    "Outlook (macOS)",
    "Apple Mail",
    "Gmail",
    "Thunderbird",
    "Samsung Mail",
    "eM Client",
    "Spark",
    "Mailbird",
  ];

  const cloudStorage = ["Dropbox", "Google Drive", "OneDrive"];

  const deployCards = [
    {
      icon: Server,
      title: "We Operate It",
      desc: "Updates, monitoring, and backups are ours to manage — you get a login, not a server to maintain.",
    },
    {
      icon: Mail,
      title: "Your Existing Clients Keep Working",
      desc: "Standard IMAP, SMTP, CalDAV, and CardDAV — Outlook, Apple Mail, and the mail app already on your phone carry on as they are.",
    },
    {
      icon: MonitorCheck,
      title: "Nothing to Install",
      desc: "Mail, files, documents, work, and meetings all run in the browser — no desktop suite, no per-device rollout.",
    },
    {
      icon: Building2,
      title: "Or Run It Yourself",
      desc: "Prefer it in-house? The identical product can be installed on your own infrastructure instead.",
    },
  ];

  return (
    <section id="migration" className="py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div
            className="text-center mb-12 md:mb-14 animate-fade-in-up"
            style={{ animationDelay: "0ms", opacity: 0, animationFillMode: "forwards" }}
          >
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border mb-4"
              style={{ background: "rgba(0,96,180,0.08)", borderColor: "rgba(0,96,180,0.18)", color: "#0060B4", letterSpacing: "0.06em" }}
            >
              HOW IT'S DELIVERED
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900"
              style={{ letterSpacing: "-0.02em" }}
            >
              We Run It. You Sign In.
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              There's no server to look after and nothing to install. Sign in from a browser, and the mail clients your team already uses keep working exactly as they do today.
            </p>
          </div>

          {/* Scrolling marquee of mail clients */}
          <div
            className="relative mb-10 md:mb-12 animate-fade-in-up"
            style={{ animationDelay: "100ms", opacity: 0, animationFillMode: "forwards" }}
          >
            <div className="overflow-hidden py-2" style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
              <div className="flex gap-3 marquee-track w-max">
                {[...mailClients, ...mailClients].map((client, index) => (
                  <span
                    key={`${client}-${index}`}
                    className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium whitespace-nowrap"
                    style={{ background: "#ffffff", borderColor: "rgba(0,96,180,0.18)", color: "#004E96" }}
                  >
                    <Mail className="w-4 h-4" style={{ color: "#0060B4" }} />
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 2×2 deployment cards */}
          <Card
            className="p-5 md:p-6 mb-10 md:mb-12 border-2 animate-fade-in-up"
            style={{
              background: "#F3F8FD",
              borderColor: "rgba(0,96,180,0.18)",
              animationDelay: "200ms",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              {deployCards.map((card) => (
                <div key={card.title} className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,96,180,0.08)", border: "1px solid rgba(0,96,180,0.18)" }}
                  >
                    <card.icon className="w-4 h-4" style={{ color: "#0060B4" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{card.title}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Cloud storage card */}
          <Card
            className="p-6 md:p-8 border-2 animate-fade-in-up hover:shadow-lg transition-shadow duration-300"
            style={{
              borderColor: "rgba(0,96,180,0.25)",
              animationDelay: "300ms",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <div className="flex items-center gap-4 md:w-1/3">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "#0060B4" }}
                >
                  <Cloud className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">Cloud Storage, Connected</h3>
                  <p className="text-gray-600 text-sm mt-1">Bring your existing files with you.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 md:w-2/3">
                {cloudStorage.map((provider) => (
                  <span
                    key={provider}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-transform duration-200 hover:scale-105"
                    style={{ background: "rgba(0,96,180,0.06)", borderColor: "rgba(0,96,180,0.18)", color: "#004E96" }}
                  >
                    <CheckCircle2 className="w-4 h-4" style={{ color: "#0060B4" }} />
                    {provider}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* Closing note */}
          <div
            className="mt-10 md:mt-12 text-center animate-fade-in-up"
            style={{ animationDelay: "400ms", opacity: 0, animationFillMode: "forwards" }}
          >
            <p className="inline-flex items-center gap-2 text-gray-600 text-sm md:text-base">
              <Sparkles className="w-4 h-4" style={{ color: "#0060B4" }} />
              The tools your team already knows keep working — nothing to relearn.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .marquee-track {
          animation: marqueeScroll 28s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
