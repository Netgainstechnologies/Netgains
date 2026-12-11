import { Card } from "../ui/card";
import { AlertCircle, Scale, HardDrive, Clock } from "lucide-react";

export function TroveProblem() {
  const problems = [
    {
      icon: Scale,
      title: "Legal & Compliance Risks",
      description: "Without proper email archiving, you risk non-compliance with regulations, failed audits, and inability to respond to legal discovery requests.",
      color: "text-[#CE2232] bg-[#FEF2F2] border-[#CE2232]"
    },
    {
      icon: HardDrive,
      title: "Data Loss & Recovery",
      description: "Relying on user mailboxes for retention means critical emails can be deleted, lost, or inaccessible when you need them most.",
      color: "text-[#CE2232] bg-[#FEF2F2] border-[#CE2232]"
    },
    {
      icon: Clock,
      title: "Time-Consuming eDiscovery",
      description: "Manually searching through mailboxes for litigation or investigations wastes valuable time and resources without guaranteed results.",
      color: "text-[#FFE004] bg-[#FFFEF0] border-[#FFE004]"
    },
    {
      icon: AlertCircle,
      title: "Storage Management Nightmares",
      description: "Ever-growing mailboxes strain infrastructure, slow performance, and create backup headaches without a proper archiving strategy.",
      color: "text-[#0974B0] bg-[#F0F7FB] border-[#0974B0]"
    }
  ];

  return (
    <section className="py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4 text-[#000000]">
              Why Email Archiving is <span className="text-[rgb(0,96,180)]">Mission-Critical</span>
            </h2>
            <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
              The risks of not having a robust email archiving solution in place
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {problems.map((problem, index) => (
              <Card key={index} className="p-8 border-2 border-[#CCCCCC] bg-white hover:shadow-lg transition-shadow">
                <div className={`flex items-center justify-center w-12 h-12 rounded-lg border-2 ${problem.color} mb-4`}>
                  <problem.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl mb-3 text-[#000000]">{problem.title}</h3>
                <p className="text-[#000000] opacity-70">{problem.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}