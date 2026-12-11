import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Star, Quote } from "lucide-react";

export function TroveTestimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      title: "IT Director",
      company: "Financial Services Ltd.",
      content: "Trove saved us during a legal discovery request. We found 5-year-old emails in seconds that would have been lost otherwise. The compliance features are exactly what we needed for SEBI audits.",
      rating: 5,
      industry: "Finance"
    },
    {
      name: "Priya Sharma",
      title: "Compliance Officer",
      company: "Healthcare Group",
      content: "The tamper-proof archiving gives us confidence that our patient communication records are secure and admissible as evidence. HIPAA compliance made easy with Trove.",
      rating: 5,
      industry: "Healthcare"
    },
    {
      name: "Amit Patel",
      title: "Legal Counsel",
      company: "Manufacturing Corp",
      content: "eDiscovery export in multiple formats saved us thousands in legal costs. The search capabilities are incredible—we can find any contract or communication instantly.",
      rating: 5,
      industry: "Manufacturing"
    }
  ];

  return (
    <section className="py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#F0F7FB] text-[#0974B0] border-[#0974B0] hover:bg-[#F0F7FB] mb-4">
              Customer Success Stories
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6 text-[#000000]">
              Trusted by <span className="text-[#0974B0]">Businesses Across India</span>
            </h2>
            <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
              See how organizations use Trove to protect their email communications and meet compliance requirements
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 border-2 border-[#CCCCCC] bg-white hover:border-[#0974B0] hover:shadow-xl transition-all duration-300 relative">
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-16 h-16 text-[#0974B0]" />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FFE004] text-[#FFE004]" />
                  ))}
                </div>
                
                <p className="text-[#000000] opacity-80 mb-6 relative z-10">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[#000000] mb-1 font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-[#000000] opacity-70">{testimonial.title}</div>
                    <div className="text-sm text-[#000000] opacity-60">{testimonial.company}</div>
                  </div>
                  <Badge className="bg-[#F0F7FB] text-[#0974B0] border-[#0974B0] hover:bg-[#F0F7FB]">
                    {testimonial.industry}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-8 bg-white rounded-2xl px-8 py-6 shadow-lg border-2 border-[#CCCCCC]">
              <div className="text-center">
                <div className="text-3xl text-[#0974B0] mb-1 font-bold">500+</div>
                <div className="text-sm text-[#000000] opacity-70">Organizations</div>
              </div>
              <div className="h-12 w-px bg-[#CCCCCC]"></div>
              <div className="text-center">
                <div className="text-3xl text-[#0974B0] mb-1 font-bold">10B+</div>
                <div className="text-sm text-[#000000] opacity-70">Emails Archived</div>
              </div>
              <div className="h-12 w-px bg-[#CCCCCC]"></div>
              <div className="text-center">
                <div className="text-3xl text-[#0974B0] mb-1 font-bold">99.9%</div>
                <div className="text-sm text-[#000000] opacity-70">Customer Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}