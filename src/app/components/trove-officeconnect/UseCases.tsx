import { motion } from "motion/react";
import { Building2, Heart, Scale, GraduationCap, Factory } from "lucide-react";

export function UseCases() {
  const useCases = [
    {
      icon: Building2,
      title: "Global Enterprise (5,000 Users)",
      industry: "Technology / SaaS",
      color: "from-blue-600 to-blue-700",
      scenario: "A fast-growing SaaS company with 5,000 employees was spending ₹75 lakh annually on Microsoft 365 E3 licenses, with mailbox storage consuming 60% of costs. Email growth was outpacing budget, and CFO demanded cost reduction without impacting productivity.",
      solution: "Deployed Trove.OfficeConnect with 12-month archiving policy. Archived 70% of email volume (350 TB) to cost-effective storage while maintaining user access through IMAP.",
      result: "Saved ₹45 lakh annually (60% reduction). ROI achieved in 4 months. IT team reclaimed 20 hours/week previously spent managing mailbox quotas."
    },
    {
      icon: Heart,
      title: "Healthcare Provider (1,200 Users)",
      industry: "Healthcare / HIPAA-Regulated",
      color: "from-red-600 to-pink-600",
      scenario: "Multi-location hospital system required 7-year email retention for HIPAA compliance. Native Microsoft 365 archiving was prohibitively expensive, and manual PST export processes were unreliable and non-compliant.",
      solution: "Implemented self-hosted Trove.OfficeConnect in private cloud with automated 7-year retention policies, legal hold capabilities, and encrypted storage meeting HIPAA requirements.",
      result: "100% HIPAA audit compliance. eDiscovery time reduced from 3 weeks to 4 hours. Avoided ₹18 lakh in potential non-compliance fines during audit."
    },
    {
      icon: Scale,
      title: "Law Firm (300 Users)",
      industry: "Legal Services",
      color: "from-indigo-600 to-purple-600",
      scenario: "Mid-sized law firm handling sensitive client communications needed indefinite email retention, instant eDiscovery for litigation support, and bulletproof chain-of-custody documentation.",
      solution: "Deployed SaaS Trove.OfficeConnect with custom retention policies per practice area (3-10 years). Integrated with case management system for automated legal holds.",
      result: "Reduced eDiscovery costs by 80% (₹12 lakh/year savings). Won disputed case using tamper-proof email evidence retrieved in 30 minutes vs. competitor's 2-week delay."
    },
    {
      icon: GraduationCap,
      title: "University (15,000 Users)",
      industry: "Higher Education",
      color: "from-green-600 to-emerald-600",
      scenario: "Large university provided Microsoft 365 to students, faculty, and staff. Alumni email retention created runaway storage costs. Graduation meant mailbox deletion, losing institutional knowledge.",
      solution: "Implemented tiered archiving: Active students (6 months active), alumni (full archive with read-only access), faculty (3-year rolling). Self-service portal for alumni to access historical emails.",
      result: "Reduced storage costs by ₹32 lakh annually. Alumni engagement improved—75% accessed archived emails within first year. Preserved 15 years of institutional email history."
    },
    {
      icon: Factory,
      title: "Manufacturing Company (2,500 Users)",
      industry: "Industrial / ISO-Certified",
      color: "from-orange-600 to-amber-600",
      scenario: "Global manufacturer needed email retention for ISO 9001/14001 compliance across 12 countries. Data residency requirements prevented using single Microsoft 365 region. Manual compliance was failing audits.",
      solution: "Deployed hybrid architecture: Self-hosted Trove in EU and India data centers for GDPR/local compliance, SaaS for US operations. Unified policy management across all regions.",
      result: "Passed all ISO audits with zero non-conformances. Met GDPR data residency requirements. Centralized management reduced compliance overhead by 60%."
    }
  ];

  return (
    <section className="section-spacing-lg bg-[#EAF4FB]">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-4 text-[#0974B0]">Real-World Use Cases</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how organizations across industries solve email management challenges with Trove.M365
          </p>
        </motion.div>

        <div className="space-y-8">
          {useCases.map((useCase, index) => {
            // Apply Zoho color palette based on index
            const headerColors = [
              'bg-[#E6F2FA]', // Light Blue - Global Enterprise
              'bg-[#E6F2FA]', // Light Blue - Healthcare
              'bg-[#E6F2FA]', // Light Blue - Law Firm
              'bg-[#E6F2FA]', // Light Blue - University
              'bg-[#E6F2FA]'  // Light Blue - Manufacturing
            ];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-[#0060b4] hover:shadow-xl transition-all"
              >
                <div className={`${headerColors[index]} text-[#0060b4] p-6`}>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-[#F0F7FB] rounded-xl flex items-center justify-center flex-shrink-0">
                      <useCase.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl mb-1">{useCase.title}</h3>
                      <p className="text-sm opacity-90">{useCase.industry}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 grid md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-sm text-[#0060b4] uppercase tracking-wide mb-2">Scenario</div>
                    <p className="text-sm text-gray-700 leading-relaxed">{useCase.scenario}</p>
                  </div>
                  
                  <div>
                    <div className="text-sm text-[#0060b4] uppercase tracking-wide mb-2">Solution</div>
                    <p className="text-sm text-gray-700 leading-relaxed">{useCase.solution}</p>
                  </div>
                  
                  <div>
                    <div className="text-sm text-[#0060b4] uppercase tracking-wide mb-2">Result</div>
                    <p className="text-sm text-gray-700 leading-relaxed">{useCase.result}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}