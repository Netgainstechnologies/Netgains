import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check, X, TrendingDown, TrendingUp } from "lucide-react";

export function SmartHybridComparison() {
  const comparisonData = [
    {
      aspect: "Cost per user",
      smartHybrid: "Mixed pricing (premium + standard)",
      allIn: "All premium pricing",
      advantage: "smarthybrid",
      detail: "Typical 30-40% savings"
    },
    {
      aspect: "Flexibility",
      smartHybrid: "Scale seats up/down by role",
      allIn: "All-or-nothing commitment",
      advantage: "smarthybrid",
      detail: "Adapt to changing needs"
    },
    {
      aspect: "Compliance",
      smartHybrid: "Unified DLP across platforms",
      allIn: "Platform-specific controls",
      advantage: "smarthybrid",
      detail: "Single security policy"
    },
    {
      aspect: "Integration complexity",
      smartHybrid: "Managed hybrid routing",
      allIn: "Single platform (simpler)",
      advantage: "allin",
      detail: "But less cost-effective"
    },
    {
      aspect: "Admin overhead",
      smartHybrid: "Single admin console",
      allIn: "Single admin console",
      advantage: "tie",
      detail: "Equal management effort"
    }
  ];

  return (
    <section id="comparison" className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(8, 153, 73, 0.2)' }} />
      <div className="absolute bottom-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(0, 96, 180, 0.1)' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
              Comparison
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">
              Why <span style={{ color: '#089949' }}>SmartHybrid</span> vs "All-in" licensing
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              See how hybrid licensing compares to putting everyone on premium seats
            </p>
          </div>

          <Card className="overflow-hidden border-2 border-gray-200 shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr style={{ backgroundColor: 'rgba(8, 153, 73, 0.05)' }}>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-sm sm:text-base">Aspect</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center" style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)' }}>
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                        <span className="text-sm sm:text-base">SmartHybrid</span>
                        <Badge className="text-white border-0 hover:bg-current text-xs" style={{ backgroundColor: '#089949' }}>
                          Recommended
                        </Badge>
                      </div>
                    </th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-sm sm:text-base">All Premium</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-sm sm:text-base hidden md:table-cell">Key Difference</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className="border-t border-gray-200 hover:bg-gray-50 transition-colors">
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-sm sm:text-base">{row.aspect}</td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center" style={{ backgroundColor: 'rgba(8, 153, 73, 0.05)' }}>
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-xs sm:text-sm" style={{ color: '#089949' }}>{row.smartHybrid}</span>
                          {row.advantage === 'smarthybrid' && (
                            <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: '#089949' }} />
                          )}
                        </div>
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-gray-700 text-xs sm:text-sm">{row.allIn}</span>
                          {row.advantage === 'allin' && (
                            <Check className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: '#0060b4' }} />
                          )}
                        </div>
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm text-gray-600 hidden md:table-cell">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <div className="mt-6 sm:mt-8 rounded-2xl p-6 sm:p-8 text-white shadow-2xl" style={{ backgroundColor: '#089949' }}>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center backdrop-blur" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                <TrendingDown className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-xl sm:text-2xl mb-2">Typical customers see 30-40% license savings in 3 months</h4>
                <p className="mb-4 text-sm sm:text-base" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                  Without sacrificing functionality for power users who need advanced features
                </p>
                <button 
                  className="bg-white px-4 sm:px-6 py-2 rounded-lg hover:shadow-lg transition-all text-sm sm:text-base w-full sm:w-auto" 
                  style={{ color: '#089949' }}
                  onClick={() => {
                    const pricingSection = document.getElementById('pricing');
                    if (pricingSection) {
                      pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  Calculate Your Savings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}