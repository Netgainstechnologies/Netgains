import { TriangleAlert, DollarSign, Lock, Settings } from "lucide-react";
import { motion } from "motion/react";

export function ProblemInteractive() {
  const problems = [
    {
      icon: TriangleAlert,
      title: "DNS Provider Outages",
      description: "A single DNS provider failure can bring your entire online presence down. Route53, Cloudflare, and others have all experienced outages.",
      impact: "100% service unavailability during provider incidents",
      color: "#DC2626",
      stat: "4-8 hours",
      statLabel: "Average outage duration"
    },
    {
      icon: DollarSign,
      title: "Cost of Downtime",
      description: "Every minute of DNS downtime costs enterprises thousands in lost revenue, productivity, and customer trust.",
      impact: "$5,600 per minute average downtime cost",
      color: "#F59E0B",
      stat: "$336K/hr",
      statLabel: "Potential revenue loss"
    },
    {
      icon: Lock,
      title: "Single-Provider Dependency",
      description: "Relying on one DNS provider creates a critical single point of failure that puts your business at unnecessary risk.",
      impact: "Vendor lock-in with no failover strategy",
      color: "#7C3AED",
      stat: "1",
      statLabel: "Points of failure"
    },
    {
      icon: Settings,
      title: "Manual Management Complexity",
      description: "Managing DNS records across multiple providers manually is error-prone, time-consuming, and doesn't scale.",
      impact: "Hours wasted on repetitive DNS configuration",
      color: "#0060b4",
      stat: "15+ hrs",
      statLabel: "Per month managing DNS"
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Subtle Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-red-100/30 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full mb-6"
              whileHover={{ scale: 1.05 }}
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(239, 68, 68, 0)",
                  "0 0 0 10px rgba(239, 68, 68, 0.1)",
                  "0 0 0 0 rgba(239, 68, 68, 0)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <TriangleAlert className="w-4 h-4" />
              <span>The DNS Challenge</span>
            </motion.div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Why DNS Redundancy Matters
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your DNS is the foundation of your online presence. A single point of failure 
              isn't just risky—it's a business continuity threat.
            </p>
          </motion.div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <motion.div 
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 cursor-pointer overflow-hidden group"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.03,
                    boxShadow: "0 20px 25px -5px rgba(239, 68, 68, 0.2)"
                  }}
                  style={{
                    borderColor: "rgb(243, 244, 246)"
                  }}
                >
                  {/* Top bar removed for cleaner flat design */}

                  <div className="flex items-start gap-4 mb-4">
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                      style={{ backgroundColor: problem.color }}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl text-gray-900 mb-2 group-hover:text-[#0060b4] transition-colors">
                        {problem.title}
                      </h3>
                      
                      {/* Stat Badge - Flat color */}
                      <div 
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-white text-sm mb-2"
                        style={{ backgroundColor: problem.color }}
                      >
                        <span className="font-bold">{problem.stat}</span>
                        <span className="text-xs opacity-90">{problem.statLabel}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{problem.description}</p>
                  
                  <motion.div 
                    className="bg-red-50 border-l-4 border-red-500 rounded p-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <p className="text-sm text-red-800">
                      <span className="font-medium">Impact:</span> {problem.impact}
                    </p>
                  </motion.div>

                  {/* Hover effect - show more info */}
                  <motion.div
                    className="mt-4 pt-4 border-t border-gray-100"
                    initial={{ height: 0, opacity: 0 }}
                    whileHover={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-xs text-cyan-600 font-medium">
                      → Hover to explore solution
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Solution Teaser - Flat Design */}
          <div 
            className="bg-[#0060b4] rounded-2xl p-8 md:p-12 text-white text-center relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-3xl mb-4">
                The Solution: Multi-Provider DNS Orchestration
              </h3>
              <p className="text-xl text-[#E8F4FC] mb-6 max-w-3xl mx-auto">
                DNSSync automatically synchronizes your DNS records across multiple providers in real-time, 
                eliminating single points of failure while simplifying management from a unified dashboard.
              </p>
              <div className="flex flex-wrap justify-center gap-8 text-center">
                {[
                  { value: "Zero", label: "Downtime Migrations" },
                  { value: "99.99%", label: "Uptime Guaranteed" },
                  { value: "<2min", label: "Failover Time" }
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="text-4xl mb-2">{item.value}</div>
                    <div className="text-sm text-[#E8F4FC]/80">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}