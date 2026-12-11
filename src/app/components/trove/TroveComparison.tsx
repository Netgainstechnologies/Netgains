import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check, X, Minus } from "lucide-react";

export function TroveComparison() {
  const comparisonData = [
    // Archiving & Storage
    { feature: "Automatic Email Archiving", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true, category: "Archiving & Storage" },
    { feature: "Journal-Level Capture", trove: true, mimecast: true, barracuda: true, googleVault: "Limited", microsoft: "Limited" },
    { feature: "Unlimited Storage", trove: true, mimecast: "Paid Tiers", barracuda: "Paid Tiers", googleVault: false, microsoft: false },
    { feature: "Tamper-Proof Archives", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "Retention Policies", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "Archive Any Email Platform", trove: true, mimecast: "Limited", barracuda: "Limited", googleVault: false, microsoft: false },
    
    // Search & Retrieval
    { feature: "Advanced Full-Text Search", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true, category: "Search & Retrieval" },
    { feature: "Sub-Second Search Results", trove: true, mimecast: "Depends", barracuda: "Depends", googleVault: true, microsoft: true },
    { feature: "Boolean Search Operators", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "Attachment Content Search", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "AI-Assisted Search", trove: true, mimecast: false, barracuda: false, googleVault: "Limited", microsoft: "Limited" },
    { feature: "Custom Search Filters", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    
    // Compliance & eDiscovery
    { feature: "Legal Hold", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true, category: "Compliance & eDiscovery" },
    { feature: "eDiscovery Export (PST/EML/MBOX)", trove: true, mimecast: true, barracuda: true, googleVault: "Limited", microsoft: true },
    { feature: "Audit Trails", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "GDPR Compliance", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "DPDPA Compliance (India)", trove: true, mimecast: "Partial", barracuda: "Partial", googleVault: false, microsoft: false },
    { feature: "HIPAA Compliance", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    
    // Data Security & Privacy
    { feature: "AES-256 Encryption", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true, category: "Data Security & Privacy" },
    { feature: "Encryption at Rest & Transit", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "Role-Based Access Control", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    { feature: "India-Based Data Centers", trove: true, mimecast: false, barracuda: false, googleVault: false, microsoft: false },
    { feature: "Data Sovereignty Guarantee", trove: true, mimecast: "Optional", barracuda: "Optional", googleVault: false, microsoft: false },
    { feature: "Two-Factor Authentication", trove: true, mimecast: true, barracuda: true, googleVault: true, microsoft: true },
    
    // Support & Deployment
    { feature: "24/7 Support", trove: true, mimecast: true, barracuda: true, googleVault: "Premium", microsoft: "Premium", category: "Support & Deployment" },
    { feature: "India-Based Support Team", trove: true, mimecast: false, barracuda: false, googleVault: false, microsoft: false },
    { feature: "Free Migration Assistance", trove: true, mimecast: "Paid", barracuda: "Paid", googleVault: false, microsoft: "Paid" },
    { feature: "Quick Setup (< 4 Hours)", trove: true, mimecast: false, barracuda: false, googleVault: "Depends", microsoft: "Depends" },
    { feature: "PST Import Tool", trove: true, mimecast: true, barracuda: true, googleVault: false, microsoft: true },
    
    // Pricing & Value
    { feature: "Unlimited Storage Included", trove: true, mimecast: false, barracuda: false, googleVault: false, microsoft: false, category: "Pricing & Value" },
    { feature: "No Per-GB Charges", trove: true, mimecast: false, barracuda: false, googleVault: false, microsoft: false },
    { feature: "Transparent Pricing", trove: true, mimecast: false, barracuda: false, googleVault: true, microsoft: true },
    { feature: "Multi-Year Discounts", trove: true, mimecast: true, barracuda: true, googleVault: false, microsoft: false },
  ];

  const platforms = [
    { name: "Trove", key: "trove", color: "blue", highlight: true },
    { name: "Mimecast", key: "mimecast", color: "gray", highlight: false },
    { name: "Barracuda", key: "barracuda", color: "gray", highlight: false },
    { name: "Google Vault", key: "googleVault", color: "gray", highlight: false },
    { name: "Microsoft 365", key: "microsoft", color: "gray", highlight: false },
  ];

  const renderCell = (value: boolean | string, isHighlight: boolean) => {
    if (typeof value === "boolean") {
      if (value) {
        return (
          <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${isHighlight ? 'bg-[#F0F7FB]' : 'bg-[#F5F5F5]'}`}>
            <Check className={`w-5 h-5 ${isHighlight ? 'text-[#0974B0]' : 'text-[#000000] opacity-50'}`} />
          </div>
        );
      } else {
        return (
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F5F5F5]">
            <X className="w-5 h-5 text-[#CCCCCC]" />
          </div>
        );
      }
    }
    return <span className={`text-sm ${isHighlight ? 'text-[#0974B0]' : 'text-[#000000] opacity-70'}`}>{value}</span>;
  };

  let currentCategory = "";

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#F0F7FB] text-[#0974B0] border-[#0974B0] hover:bg-[#F0F7FB] mb-4">
              Comprehensive Comparison
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6 text-[#000000]">
              Why Choose <span className="text-[#0974B0]">Trove</span>
            </h2>
            <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
              See how Trove compares to leading email archiving solutions
            </p>
          </div>

          <Card className="overflow-hidden border-2 border-[#CCCCCC] shadow-2xl bg-white">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[#CCCCCC]">
                      <th className="px-6 py-5 text-left bg-[#F5F5F5] sticky left-0 z-10">
                        <span className="text-[#000000]">Feature</span>
                      </th>
                      {platforms.map((platform) => (
                        <th 
                          key={platform.key} 
                          className={`px-6 py-5 text-center min-w-[140px] ${
                            platform.highlight 
                              ? 'bg-[#0974B0] text-white' 
                              : 'bg-[#F5F5F5] text-[#000000]'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <span className={platform.highlight ? '' : ''}>{platform.name}</span>
                            {platform.highlight && (
                              <Badge className="bg-[#219E4A] text-white border-[#219E4A] hover:bg-[#219E4A] text-xs">
                                Best Value
                              </Badge>
                            )}
                          </div>
                        </th>
                      ))}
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
                          <tr key={`category-${index}`} className="bg-[#F0F7FB] border-t-2 border-[#0974B0]">
                            <td colSpan={6} className="px-6 py-3">
                              <span className="text-[#0974B0] font-semibold">{row.category}</span>
                            </td>
                          </tr>
                        );
                      }
                      
                      rows.push(
                        <tr 
                          key={`row-${index}`}
                          className="border-b border-[#F5F5F5] hover:bg-[#F0F7FB] transition-colors group"
                        >
                          <td className="px-6 py-4 text-[#000000] bg-white sticky left-0 z-10 group-hover:bg-[#F0F7FB]">
                            {row.feature}
                          </td>
                          {platforms.map((platform) => (
                            <td 
                              key={platform.key} 
                              className={`px-6 py-4 text-center ${
                                platform.highlight ? 'bg-[#F0F7FB]/50' : ''
                              }`}
                            >
                              {renderCell(row[platform.key as keyof typeof row] as boolean | string, platform.highlight)}
                            </td>
                          ))}
                        </tr>
                      );
                      
                      return rows;
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

          <div className="mt-8 text-center">
            <p className="text-[#000000] opacity-60">
              * Comparison based on current standard business plans. Features and limits may vary by specific plan tier and pricing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}