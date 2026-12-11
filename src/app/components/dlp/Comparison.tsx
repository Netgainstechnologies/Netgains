import { Check, X, AlertTriangle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

const comparisonData = [
  {
    feature: "PII/PHI/PCI data detection",
    traditional: "check",
    spamfence: "check-plus"
  },
  {
    feature: "OCR & image scanning",
    traditional: "no",
    spamfence: "check"
  },
  {
    feature: "Real-time content inspection with AI",
    traditional: "partial",
    spamfence: "check"
  },
  {
    feature: "Behavioral analytics & insider threat detection",
    traditional: "no",
    spamfence: "check"
  },
  {
    feature: "Compliance automation (SOC 2 and ISO 27001)",
    traditional: "partial",
    spamfence: "check"
  },
  {
    feature: "Custom policy enforcement & remediation",
    traditional: "partial",
    spamfence: "check"
  }
];

export function Comparison() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Why Choose SpamFence DLP?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              See how SpamFence DLP compares to traditional DLP solutions
            </p>
          </div>
          
          {/* Mobile: Horizontal scroll wrapper */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-200">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#E6F2FA]">
                    <TableHead className="text-sm sm:text-base md:text-lg text-gray-900 p-3 sm:p-4 min-w-[200px]">Feature</TableHead>
                    <TableHead className="text-sm sm:text-base md:text-lg text-center text-gray-900 p-3 sm:p-4 min-w-[140px]">Traditional DLP</TableHead>
                    <TableHead className="text-sm sm:text-base md:text-lg text-center bg-[#D4E8F7] text-[#0060b4] p-3 sm:p-4 min-w-[160px]">SpamFence AI DLP</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonData.map((row, index) => (
                    <TableRow key={index} className="border-b border-gray-200 hover:bg-[#F5F9FC] transition-colors duration-150">
                      <TableCell className="py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm md:text-base text-gray-900 min-w-[200px]">{row.feature}</TableCell>
                      <TableCell className="text-center py-3 sm:py-4 px-3 sm:px-4 min-w-[140px]">
                        {row.traditional === "check" && (
                          <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mx-auto" />
                        )}
                        {row.traditional === "no" && (
                          <X className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 mx-auto" />
                        )}
                        {row.traditional === "partial" && (
                          <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600 mx-auto" />
                        )}
                      </TableCell>
                      <TableCell className="text-center py-3 sm:py-4 px-3 sm:px-4 bg-[#F0F7FB] min-w-[160px]">
                        {row.spamfence === "check" && (
                          <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mx-auto" />
                        )}
                        {row.spamfence === "check-plus" && (
                          <div className="flex flex-col sm:flex-row items-center justify-center gap-1">
                            <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                            <span className="text-[#0060b4] text-xs sm:text-sm whitespace-nowrap">+ AI-powered</span>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            {/* Mobile scroll hint */}
            <div className="block sm:hidden text-center py-2 text-xs text-gray-500 bg-gray-50 border-t border-gray-200">
              ← Swipe to view more →
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}