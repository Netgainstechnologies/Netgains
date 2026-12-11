import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
  accentColor?: string;
  onNavigate?: (page: string) => void;
  serviceName?: string;
  serviceId?: string;
}

export function FAQ({ 
  title = "Frequently Asked Questions",
  subtitle = "Find answers to common questions about our service",
  items,
  accentColor = "#0060b4",
  onNavigate,
  serviceName,
  serviceId = "esigner"
}: FAQProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 sm:mb-5 border-2" style={{ borderColor: accentColor + "20" }}>
              <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: accentColor }} aria-hidden="true" />
              <span className="text-sm sm:text-base font-medium" style={{ color: accentColor }}>FAQ</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              {title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-3 sm:space-y-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-150"
              >
                <button
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-start justify-between text-left hover:bg-gray-50 transition-colors duration-150 min-h-[56px]"
                  aria-expanded={expandedIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <h3 className="text-base sm:text-lg md:text-xl text-gray-900 font-medium pr-3 sm:pr-4 leading-snug flex-1">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 transition-transform duration-150 ${
                      expandedIndex === index ? "rotate-180" : ""
                    }`}
                    style={{ color: accentColor }}
                    aria-hidden="true"
                  />
                </button>
                
                {expandedIndex === index && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-gray-100 pt-3 sm:pt-4"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div className="mt-10 sm:mt-12 bg-white border-2 rounded-2xl p-6 sm:p-8 text-center shadow-sm" style={{ borderColor: accentColor + "20" }}>
            <h3 className="text-xl sm:text-2xl text-gray-900 mb-3 sm:mb-4">
              Still have questions?
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6 max-w-xl mx-auto">
              Our team is here to help. Get in touch with our experts for personalized assistance.
            </p>
            <button
              onClick={() => onNavigate?.(`contact?service=${serviceId}`)}
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-white font-medium hover:opacity-90 transition-opacity duration-150 text-sm sm:text-base min-h-[48px]"
              style={{ backgroundColor: accentColor }}
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}