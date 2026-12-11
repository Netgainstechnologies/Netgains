import { Check, X, AlertTriangle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

const comparisonData = [
  {
    feature: "SPF/DKIM/DMARC reliance",
    traditional: "check",
    spamfence: "check-plus"
  },
  {
    feature: "Detects compromised SaaS accounts",
    traditional: "no",
    spamfence: "check"
  },
  {
    feature: "Real-time AI phishing detection",
    traditional: "partial",
    spamfence: "check"
  },
  {
    feature: "Behavioral threat analysis",
    traditional: "no",
    spamfence: "check"
  },
  {
    feature: "Data privacy compliance (SOC 2, GDPR)",
    traditional: "partial",
    spamfence: "check"
  }
];

export function Comparison() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#bad3c1]/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 font-bold leading-tight">
              Why Choose SpamFence?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#726e6e] leading-relaxed">
              See how SpamFence Email Security compares to traditional email filters
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-xl overflow-hidden border-2 border-[#11a958]/30">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#bad3c1]/30 to-[#bad3c1]/20">
                  <TableHead className="text-sm sm:text-base md:text-lg font-bold text-gray-900 p-3 sm:p-4">Feature</TableHead>
                  <TableHead className="text-sm sm:text-base md:text-lg text-center font-bold text-gray-900 p-3 sm:p-4">Traditional Filters</TableHead>
                  <TableHead className="text-sm sm:text-base md:text-lg text-center font-bold bg-[#11a958]/10 text-[#11a958] p-3 sm:p-4">SpamFence Email Security</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row, index) => (
                  <TableRow key={index} className="border-b border-[#bad3c1]/30 hover:bg-[#bad3c1]/5 transition-colors duration-150">
                    <TableCell className="py-3 sm:py-4 px-3 sm:px-4 font-medium text-xs sm:text-sm md:text-base text-[#726e6e]">{row.feature}</TableCell>
                    <TableCell className="text-center py-3 sm:py-4 px-3 sm:px-4">
                      {row.traditional === "check" && (
                        <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#11a958] mx-auto" />
                      )}
                      {row.traditional === "no" && (
                        <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#ee292c] mx-auto" />
                      )}
                      {row.traditional === "partial" && (
                        <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-[#ee8880] mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="text-center py-3 sm:py-4 px-3 sm:px-4 bg-[#11a958]/5">
                      {row.spamfence === "check" && (
                        <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#11a958] mx-auto" />
                      )}
                      {row.spamfence === "check-plus" && (
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                          <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#11a958]" />
                          <span className="text-[#11a958] font-semibold text-xs sm:text-sm">+ AI behavioral layer</span>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
}