import { TriangleAlert, DollarSign, Lock, Settings } from "lucide-react";

export function Problem() {
  const problems = [
    {
      icon: TriangleAlert,
      title: "DNS Provider Outages",
      description: "A single DNS provider failure can bring your entire online presence down. Route53, Cloudflare, and others have all experienced outages.",
      impact: "100% service unavailability during provider incidents",
      color: "from-red-500 to-orange-600"
    },
    {
      icon: DollarSign,
      title: "Cost of Downtime",
      description: "Every minute of DNS downtime costs enterprises thousands in lost revenue, productivity, and customer trust.",
      impact: "$5,600 per minute average downtime cost",
      color: "from-orange-500 to-yellow-600"
    },
    {
      icon: Lock,
      title: "Single-Provider Dependency",
      description: "Relying on one DNS provider creates a critical single point of failure that puts your business at unnecessary risk.",
      impact: "Vendor lock-in with no failover strategy",
      color: "from-purple-500 to-indigo-600"
    },
    {
      icon: Settings,
      title: "Manual Management Complexity",
      description: "Managing DNS records across multiple providers manually is error-prone, time-consuming, and doesn't scale.",
      impact: "Hours wasted on repetitive DNS configuration",
      color: "from-cyan-500 to-blue-600"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full mb-6">
              <TriangleAlert className="w-4 h-4" />
              <span>The DNS Challenge</span>
            </div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Why DNS Redundancy Matters
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your DNS is the foundation of your online presence. A single point of failure 
              isn't just risky—it's a business continuity threat.
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-cyan-200 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${problem.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl text-gray-900 mb-2">{problem.title}</h3>
                      <p className="text-gray-600 mb-3">{problem.description}</p>
                      <div className="bg-red-50 border-l-4 border-red-500 rounded p-3">
                        <p className="text-sm text-red-800">
                          <span className="font-medium">Impact:</span> {problem.impact}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Solution Teaser */}
          <div className="bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white text-center">
            <h3 className="text-3xl mb-4">The Solution: Multi-Provider DNS Orchestration</h3>
            <p className="text-xl text-cyan-100 mb-6 max-w-3xl mx-auto">
              DNSSync automatically synchronizes your DNS records across multiple providers in real-time, 
              eliminating single points of failure while simplifying management from a unified dashboard.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div>
                <div className="text-4xl mb-2">Zero</div>
                <div className="text-sm text-cyan-200">Downtime Migrations</div>
              </div>
              <div>
                <div className="text-4xl mb-2">99.99%</div>
                <div className="text-sm text-cyan-200">Uptime Guaranteed</div>
              </div>
              <div>
                <div className="text-4xl mb-2">{'<2min'}</div>
                <div className="text-sm text-cyan-200">Failover Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}