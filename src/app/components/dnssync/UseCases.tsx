import { Building2, Users, Code, Cloud, Briefcase } from "lucide-react";

export function UseCases() {
  const useCases = [
    {
      icon: Building2,
      title: "Enterprise IT Teams",
      description: "Large organizations need DNS reliability and centralized management across global infrastructure.",
      challenges: ["Multi-cloud DNS management", "Disaster recovery requirements", "Compliance & audit trails"],
      solution: "DNSSync provides enterprise-grade redundancy with automated failover and complete audit logging for compliance.",
      results: ["99.99% uptime achieved", "50% reduction in DNS management time", "Zero unplanned DNS outages"]
    },
    {
      icon: Users,
      title: "Managed Service Providers",
      description: "MSPs managing DNS for dozens or hundreds of clients need scalable, isolated, multi-tenant solutions.",
      challenges: ["Managing multiple client DNS estates", "White-label service delivery", "Centralized billing and reporting"],
      solution: "Multi-tenant architecture with client isolation, white-labeling, and per-client reporting makes MSP operations seamless.",
      results: ["Manage 100+ clients from one platform", "White-labeled customer portals", "Automated client billing"]
    },
    {
      icon: Code,
      title: "DevOps & Platform Teams",
      description: "Modern DevOps teams require infrastructure-as-code, GitOps workflows, and CI/CD integration for DNS.",
      challenges: ["Manual DNS changes slow down deployments", "No version control for DNS records", "Risk of manual errors"],
      solution: "Git integration, Terraform support, and comprehensive APIs enable full DNS automation within existing DevOps pipelines.",
      results: ["DNS-as-code in Git repositories", "PR-based DNS change reviews", "Automated deployments via CI/CD"]
    },
    {
      icon: Cloud,
      title: "SaaS Companies",
      description: "SaaS platforms require high-availability DNS with zero downtime during infrastructure changes.",
      challenges: ["DNS single point of failure", "Zero-downtime migration needs", "Scaling across multiple regions"],
      solution: "Multi-provider redundancy eliminates single points of failure, while zero-downtime migrations enable seamless infrastructure changes.",
      results: ["Eliminated DNS as SPOF", "Zero-downtime provider migrations", "Global DNS load distribution"]
    },
    {
      icon: Briefcase,
      title: "Digital Agencies",
      description: "Agencies managing websites and digital properties for multiple clients need efficient DNS management at scale.",
      challenges: ["Managing DNS for multiple client domains", "Different provider preferences per client", "Time-consuming manual updates"],
      solution: "Unified dashboard supports multiple providers simultaneously, enabling agencies to manage all client DNS from one place.",
      results: ["Manage 200+ domains efficiently", "Support any provider client prefers", "80% time savings on DNS tasks"]
    }
  ];

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#E8F4FC] text-[#0060b4] px-4 py-2 rounded-full mb-6">
              <Briefcase className="w-4 h-4" />
              <span>Who Uses DNSSync</span>
            </div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Built for Modern Infrastructure Teams
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From enterprise IT to digital agencies, DNSSync adapts to your unique DNS management needs
            </p>
          </div>

          {/* Use Cases */}
          <div className="space-y-8">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                >
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Left Column - Icon & Title */}
                    <div className="bg-[#0060b4] p-8 text-white flex flex-col justify-center">
                      <Icon className="w-16 h-16 mb-4 opacity-90" />
                      <h3 className="text-2xl mb-3">{useCase.title}</h3>
                      <p className="text-[#E8F4FC]">{useCase.description}</p>
                    </div>

                    {/* Right Column - Details */}
                    <div className="md:col-span-2 p-8">
                      {/* Challenges */}
                      <div className="mb-6">
                        <h4 className="text-lg text-gray-900 mb-3">Common Challenges:</h4>
                        <ul className="space-y-2">
                          {useCase.challenges.map((challenge, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-600">
                              <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                              </svg>
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Solution */}
                      <div className="mb-6 bg-cyan-50 border-l-4 border-cyan-500 rounded p-4">
                        <h4 className="text-lg text-cyan-900 mb-2">DNSSync Solution:</h4>
                        <p className="text-gray-700">{useCase.solution}</p>
                      </div>

                      {/* Results */}
                      <div>
                        <h4 className="text-lg text-gray-900 mb-3">Customer Results:</h4>
                        <div className="flex flex-wrap gap-3">
                          {useCase.results.map((result, idx) => (
                            <div key={idx} className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-2 rounded-full text-sm">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <span>{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}