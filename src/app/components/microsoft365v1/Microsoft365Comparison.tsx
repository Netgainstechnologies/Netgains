import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check, X } from "lucide-react";

export function Microsoft365Comparison() {
  const comparisonData = [
    // Support & Service
    { feature: "24/7 Phone Support", netgains: true, typical: "Paid/Limited", category: "Support & Service" },
    { feature: "Dedicated Support Team", netgains: true, typical: false },
    { feature: "India-Based Engineers", netgains: true, typical: false },
    { feature: "Direct Issue Resolution", netgains: true, typical: false },
    { feature: "Microsoft Escalation Handling", netgains: true, typical: false },
    { feature: "Average Response Time", netgains: "< 2 hours", typical: "24-48 hours" },
    { feature: "Weekend Support Included", netgains: true, typical: "Paid Extra" },
    
    // Migration & Onboarding
    { feature: "Free Migration Assistance", netgains: true, typical: "Paid Service", category: "Migration & Onboarding" },
    { feature: "Data Transfer Management", netgains: true, typical: "Self-Service" },
    { feature: "DNS Configuration Help", netgains: true, typical: "Limited" },
    { feature: "User Training Sessions", netgains: true, typical: false },
    { feature: "Post-Migration Support", netgains: "90 days", typical: "7-30 days" },
    
    // Security & Compliance
    { feature: "Advanced Email Security", netgains: "SpamFence Included", typical: "Basic/Extra Cost", category: "Security & Compliance" },
    { feature: "AI-Powered Threat Detection", netgains: true, typical: false },
    { feature: "Data Loss Prevention (DLP)", netgains: "Enhanced", typical: "Standard" },
    { feature: "Email Encryption", netgains: true, typical: "Premium Only" },
    { feature: "Zero Trust Email Gateway", netgains: true, typical: false },
    { feature: "India Data Residency Options", netgains: true, typical: false },
    { feature: "DPDPA Compliance Support", netgains: true, typical: false },
    
    // Management & Monitoring
    { feature: "Proactive Monitoring", netgains: true, typical: false, category: "Management & Monitoring" },
    { feature: "Usage Analytics & Reports", netgains: true, typical: "Limited" },
    { feature: "License Optimization Advice", netgains: true, typical: false },
    { feature: "Automated Backup Solutions", netgains: "Available", typical: "Extra Cost" },
    { feature: "Single Point of Contact", netgains: true, typical: false },
    
    // Value & Pricing
    { feature: "Transparent Pricing", netgains: true, typical: "Variable", category: "Value & Pricing" },
    { feature: "No Hidden Costs", netgains: true, typical: false },
    { feature: "Volume Discounts", netgains: true, typical: "Limited" },
    { feature: "Flexible Payment Terms", netgains: true, typical: "Prepaid Only" },
    { feature: "Security Add-ons Included", netgains: true, typical: false },
  ];

  const renderCell = (value: boolean | string, isNetGains: boolean) => {
    if (typeof value === "boolean") {
      if (value) {
        return (
          <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${isNetGains ? 'bg-[#0060b4]/10' : 'bg-gray-100'}`}>
            <Check className={`w-5 h-5 ${isNetGains ? 'text-[#0060b4]' : 'text-gray-600'}`} />
          </div>
        );
      } else {
        return (
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-50">
            <X className="w-5 h-5 text-gray-300" />
          </div>
        );
      }
    }
    return <span className={`text-sm ${isNetGains ? 'text-[#0060b4]' : 'text-gray-700'}`}>{value}</span>;
  };

  let currentCategory = "";

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gray-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gray-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-3 sm:mb-4">
              Detailed Comparison
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-tight">
              NetGains vs. Typical Microsoft Partners
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              See the difference that true partnership and dedicated support makes
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gray-100 rounded-3xl opacity-20 blur-xl" />
            <Card className="relative overflow-hidden border-none shadow-2xl bg-white">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-left bg-gray-50/80 sticky left-0 z-10">
                        <span className="text-sm sm:text-base text-gray-700">Feature</span>
                      </th>
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-center min-w-[140px] sm:min-w-[180px] bg-[#0060b4] text-white">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-sm sm:text-base">NetGains</span>
                          <Badge className="bg-[#FED600] text-gray-900 border-[#FED600] hover:bg-[#FED600] text-xs">
                            CSP Partner+
                          </Badge>
                        </div>
                      </th>
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-center min-w-[140px] sm:min-w-[180px] bg-gray-50/80 text-gray-700">
                        <span className="text-sm sm:text-base">Typical Microsoft Partners</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, index) => {
                      const isNewCategory = row.category && row.category !== currentCategory;
                      if (isNewCategory) {
                        currentCategory = row.category || "";
                      }

                      const rows = [];
                      
                      if (isNewCategory) {
                        rows.push(
                          <tr key={`category-${index}`} className="bg-gray-50 border-t-2 border-gray-200">
                            <td colSpan={3} className="px-4 sm:px-6 py-2 sm:py-3">
                              <span className="text-sm sm:text-base text-[#0060b4] font-medium">{row.category}</span>
                            </td>
                          </tr>
                        );
                      }
                      
                      rows.push(
                        <tr 
                          key={`row-${index}`}
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150 group"
                        >
                          <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-700 bg-white/80 sticky left-0 z-10 group-hover:bg-gray-50">
                            {row.feature}
                          </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4 text-center bg-[#0060b4]/5">
                            {renderCell(row.netgains, true)}
                          </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4 text-center">
                            {renderCell(row.typical, false)}
                          </td>
                        </tr>
                      );
                      
                      return rows;
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              * Comparison based on typical Microsoft CSP partners. Individual partner offerings may vary.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}