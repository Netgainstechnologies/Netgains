import { useState } from "react";
import { FileText, BookOpen, TrendingUp, Download, ExternalLink } from "lucide-react";

const documents = [
  {
    title: "WAFence Product Datasheet",
    description: "Complete technical specifications and feature overview",
    type: "PDF",
    icon: FileText,
  },
  {
    title: "Deployment Guide",
    description: "Step-by-step implementation and configuration manual",
    type: "PDF",
    icon: BookOpen,
  },
  {
    title: "Security Architecture Whitepaper",
    description: "In-depth analysis of WAFence security mechanisms",
    type: "PDF",
    icon: FileText,
  },
  {
    title: "API Documentation",
    description: "Complete API reference for custom integrations",
    type: "Online",
    icon: BookOpen,
  },
];

const caseStudies = [
  {
    company: "Global FinTech Leader",
    industry: "Financial Services",
    challenge: "Protecting customer-facing banking applications from sophisticated DDoS attacks and credential stuffing.",
    results: [
      "99.9% attack mitigation rate",
      "Zero security incidents post-deployment",
      "40% reduction in infrastructure costs",
    ],
    icon: TrendingUp,
  },
  {
    company: "E-Commerce Platform",
    industry: "Retail",
    challenge: "Securing API endpoints handling millions of transactions while maintaining sub-50ms response times.",
    results: [
      "Blocked 2M+ malicious requests daily",
      "Maintained 99.99% uptime during peak sales",
      "Improved checkout conversion by 15%",
    ],
    icon: TrendingUp,
  },
  {
    company: "Healthcare SaaS Provider",
    industry: "Healthcare",
    challenge: "Protecting patient data APIs from zero-day vulnerabilities.",
    results: [
      "Detected and blocked 3 zero-day exploits",
      "Reduced false positives by 85%",
    ],
    icon: TrendingUp,
  },
];

export function ResourceHub() {
  const [activeTab, setActiveTab] = useState<"documents" | "cases">("documents");

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Resource Hub
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to understand, deploy, and maximize WAFence
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 lg:mb-12">
            <button
              onClick={() => setActiveTab("documents")}
              className={`h-12 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all duration-150 border-2 text-sm sm:text-base ${
                activeTab === "documents"
                  ? "bg-[#1d71b7] text-white border-[#1d71b7] shadow-lg"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[#1d71b7]"
              }`}
            >
              Documents
            </button>
            <button
              onClick={() => setActiveTab("cases")}
              className={`h-12 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all duration-150 border-2 text-sm sm:text-base ${
                activeTab === "cases"
                  ? "bg-[#1d71b7] text-white border-[#1d71b7] shadow-lg"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[#1d71b7]"
              }`}
            >
              Case Studies
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "documents" && (
            <div className="grid md:grid-cols-2 gap-6">
              {documents.map((doc, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-[#1d71b7] transition-all cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center flex-shrink-0">
                      <doc.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg text-gray-900 group-hover:text-[#1d71b7] transition-colors font-medium">
                          {doc.title}
                        </h3>
                        <span className="text-xs bg-[#089949]/10 text-[#089949] border border-[#089949]/20 px-2 py-1 rounded">
                          {doc.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{doc.description}</p>
                      <div className="flex items-center gap-2 text-sm text-[#1d71b7]">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "cases" && (
            <div className="space-y-8">
              {caseStudies.map((study, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center flex-shrink-0">
                      <study.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl text-gray-900 mb-1">
                        {study.company}
                      </h3>
                      <p className="text-sm text-gray-500">{study.industry}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm uppercase tracking-wide text-[#1d71b7] mb-2 font-medium">Challenge</h4>
                    <p className="text-base text-gray-700">{study.challenge}</p>
                  </div>

                  <div>
                    <h4 className="text-sm uppercase tracking-wide text-[#1d71b7] mb-4 font-medium">Results</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      {study.results.map((result, i) => (
                        <div key={i} className="bg-[#089949]/5 p-4 rounded-lg border-2 border-[#089949]/20">
                          <p className="text-sm text-gray-900">{result}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="mt-6 flex items-center gap-2 text-base text-[#1d71b7] hover:text-[#e52c6f] transition-colors">
                    <span>Read Full Case Study</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
