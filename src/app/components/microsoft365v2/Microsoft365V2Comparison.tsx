import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check, X } from "lucide-react";

export function Microsoft365V2Comparison() {
  const comparisonData = [
    {
      category: "Support",
      netgains: "24/7 phone support in Hindi & English",
      microsoft: "Online tickets only, 24-48hr response",
      others: "Email support during business hours",
      highlight: true
    },
    {
      category: "Migration Service",
      netgains: "Free white-glove migration included",
      microsoft: "Self-service migration tools only",
      others: "₹500-1000/user migration charges"
    },
    {
      category: "Setup Time",
      netgains: "Live in 24 hours with full migration",
      microsoft: "DIY setup, can take weeks",
      others: "3-7 business days"
    },
    {
      category: "Email Security",
      netgains: "SpamFence integration (99.9% accuracy)",
      microsoft: "Basic Exchange Online Protection",
      others: "Standard Microsoft security only"
    },
    {
      category: "Response Time",
      netgains: "< 15 minutes average",
      microsoft: "24-48 hours for tickets",
      others: "4-24 hours"
    },
    {
      category: "Account Manager",
      netgains: "Dedicated manager for all accounts",
      microsoft: "Enterprise accounts only",
      others: "Usually shared/no manager",
      highlight: true
    },
    {
      category: "Training",
      netgains: "Free user training & documentation",
      microsoft: "Self-service resources only",
      others: "Paid training sessions"
    },
    {
      category: "Value Proposition",
      netgains: "Volume Discounts",
      microsoft: "Volume Discounts",
      others: "Volume Discounts"
    },
    {
      category: "Local Expertise",
      netgains: "India-based team understands local needs",
      microsoft: "Global support, language barriers",
      others: "Varies by partner"
    },
    {
      category: "Escalation to Microsoft",
      netgains: "Direct partner channel for quick escalation",
      microsoft: "Standard support queue",
      others: "Goes through Microsoft support"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-4">
              Side-by-Side Comparison
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              NetGains vs Other Microsoft Partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Why pay the same price for inferior support? See exactly what makes NetGains different.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto mb-12">
            <table className="w-full border-2 border-gray-200 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#0060b4] text-white">
                  <th className="py-4 px-6 text-left">Feature</th>
                  <th className="py-4 px-6 text-center bg-[#0060b4]">
                    <div className="flex flex-col items-center">
                      <Badge className="bg-yellow-400 text-gray-900 hover:bg-yellow-400 mb-2">
                        ⭐ Recommended
                      </Badge>
                      <span className="text-xl">NetGains</span>
                    </div>
                  </th>
                  <th className="py-4 px-6 text-center">Direct from Microsoft</th>
                  <th className="py-4 px-6 text-center">Other Partners</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr 
                    key={index} 
                    className={`border-t border-gray-200 ${
                      row.highlight ? 'bg-[#0060b4]/5' : index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="py-4 px-6">
                      <span className={row.highlight ? 'font-semibold text-gray-900' : 'text-gray-700'}>
                        {row.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center bg-[#0060b4]/5">
                      <div className="flex items-center justify-center gap-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-sm text-gray-900">{row.netgains}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{row.microsoft}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{row.others}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden space-y-6 mb-12">
            {comparisonData.map((row, index) => (
              <Card key={index} className={`border-2 ${row.highlight ? 'border-[#0060b4]/20' : 'border-gray-200'}`}>
                <CardContent className="pt-6">
                  <h3 className="text-lg mb-4">{row.category}</h3>
                  <div className="space-y-3">
                    <div className="bg-[#0060b4]/5 rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-1">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-[#0060b4]">NetGains</span>
                      </div>
                      <p className="text-sm text-gray-900">{row.netgains}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-1">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">Microsoft Direct</span>
                      </div>
                      <p className="text-sm text-gray-600">{row.microsoft}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-1">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">Other Partners</span>
                      </div>
                      <p className="text-sm text-gray-600">{row.others}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gray-50 border-gray-200">
            <CardContent className="pt-8 pb-8">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-2xl mb-4">The Bottom Line</h3>
                <p className="text-lg text-gray-700 mb-6">
                  Microsoft 365 pricing is the same regardless of where you buy. So why settle for 
                  inferior support when NetGains gives you enterprise-grade service at no extra cost?
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="text-3xl text-[#0060b4] mb-2">₹0</div>
                    <div className="text-sm text-gray-600">Extra Cost vs Microsoft Direct</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="text-3xl text-[#0060b4] mb-2">10x</div>
                    <div className="text-sm text-gray-600">Better Support Than Typical Partners</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="text-3xl text-[#0060b4] mb-2">₹25K</div>
                    <div className="text-sm text-gray-600">Free Migration Value</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}