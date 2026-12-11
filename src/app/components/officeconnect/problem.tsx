import { Card } from "../ui/card";
import { MessageSquare, RefreshCw, BellOff, CalendarClock } from "lucide-react";

export function OfficeConnectProblem() {
  const problems = [
    {
      icon: MessageSquare,
      title: "Unanswered Messages",
      description:
        "A message goes out and gets no reply. Without a way to track it, following up depends entirely on remembering to.",
      accent: "blue",
    },
    {
      icon: RefreshCw,
      title: "Duplicate Approvals",
      description:
        "The same request comes back around because the first one got buried in the inbox instead of surfacing when it mattered.",
      accent: "green",
    },
    {
      icon: BellOff,
      title: "Contacts Going Quiet",
      description:
        "An active vendor or customer relationship goes silent, and there's no way to notice until it becomes a bigger issue.",
      accent: "blue",
    },
    {
      icon: CalendarClock,
      title: "Commitments Without Reminders",
      description:
        "Something agreed to in passing has no built-in way to resurface later, so it's easy to lose track of.",
      accent: "green",
    },
  ];

  const accentStyles: Record<string, { bg: string; icon: string }> = {
    blue:  { bg: "rgba(0,96,180,0.08)",  icon: "#0060b4" },
    green: { bg: "rgba(8,153,73,0.08)",  icon: "#067A3A" },
  };

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span
              className="inline-block text-xs font-semibold tracking-wide uppercase mb-3"
              style={{ color: "#0060b4", letterSpacing: "0.08em" }}
            >
              Why OfficeConnect Exists
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900"
              style={{ letterSpacing: "-0.02em" }}
            >
              Nothing Falls Through{" "}
              <span style={{ color: "#067A3A" }}>the Cracks</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ordinary email doesn't track anything on its own — unanswered messages, pending approvals, and stalled conversations all rely on someone remembering to follow up.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {problems.map((problem, index) => {
              const accent = accentStyles[problem.accent];
              const Icon = problem.icon;
              return (
                <Card
                  key={problem.title}
                  className="p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-200 animate-fade-in-up"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    opacity: 0,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: accent.bg }}
                    >
                      <Icon className="w-6 h-6" style={{ color: accent.icon }} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-900">
                      {problem.title}
                    </h3>
                    <p className="text-gray-600 text-base leading-relaxed">{problem.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>

          <div
            className="mt-10 md:mt-12 text-center text-gray-600 text-base md:text-lg max-w-3xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "400ms", opacity: 0, animationFillMode: "forwards" }}
          >
            OfficeConnect is built to track all of this automatically, so it doesn't rely on memory.
          </div>
        </div>
      </div>
    </section>
  );
}
