import { TestimonialCard } from "../shared/TestimonialCard";
import { SectionHeader } from "../shared/SectionHeader";

export function Testimonials() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Customer Insight"
        />
        
        <div className="max-w-4xl mx-auto">
          <TestimonialCard
            quote="SpamFence helped us stop attacks that our Microsoft 365 filters completely missed. The AI DLP feature is a game changer for data protection."
            author="CTO"
            role="Chief Technology Officer"
            company="FinServ Cloud Solutions"
            accentColor="#11a958"
            borderColor="#bad3c150"
          />
        </div>
      </div>
    </section>
  );
}