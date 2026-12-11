import { motion } from "motion/react";
import { Quote, TrendingDown, Clock, Shield } from "lucide-react";

export function CustomerSuccessStories() {
  const testimonials = [
    {
      company: "TechCorp India",
      industry: "SaaS / Technology",
      size: "4,500 employees",
      quote: "Trove.OfficeConnect saved us ₹42 lakhs in the first year alone. The implementation was flawless—our users never even noticed the transition. Our CFO now asks why we didn't do this sooner.",
      author: "Rajesh Kumar",
      title: "CTO, TechCorp India",
      metric: "₹42L",
      metricLabel: "First-Year Savings",
      icon: TrendingDown
    },
    {
      company: "HealthPlus Hospital Network",
      industry: "Healthcare / HIPAA",
      size: "1,200 employees",
      quote: "We passed our most rigorous HIPAA audit with zero findings. The eDiscovery capabilities turned a 3-week nightmare into a 4-hour task. Trove.OfficeConnect isn't just a cost savings tool—it's our compliance insurance policy.",
      author: "Dr. Priya Sharma",
      title: "Chief Compliance Officer",
      metric: "100%",
      metricLabel: "Audit Pass Rate",
      icon: Shield
    },
    {
      company: "LegalEdge Partners",
      industry: "Legal Services",
      size: "350 lawyers",
      quote: "Time is money in our business. Trove.OfficeConnect reduced our eDiscovery response time from weeks to hours. We won a major case because we could produce evidence faster than opposing counsel. That alone paid for 3 years of licensing.",
      author: "Adv. Meera Patel",
      title: "Managing Partner",
      metric: "75%",
      metricLabel: "Faster eDiscovery",
      icon: Clock
    }
  ];

  return (
    <section className="section-spacing-lg bg-[#EAF4FB]">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-4 text-[#0060b4]">Customer Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from organizations that transformed their email management
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            // Apply Zoho color palette based on index
            const headerColors = [
              'bg-[#0060b4]',  // Blue - first card
              'bg-[#0060b4]',  // Blue - second card
              'bg-[#0060b4]'   // Blue - third card
            ];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-200 hover:border-[#0060b4] transition-all flex flex-col"
              >
                {/* Header with Metric */}
                <div className={`${headerColors[index]} text-white p-6`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <testimonial.icon className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl">{testimonial.metric}</div>
                      <div className="text-xs text-white/80">{testimonial.metricLabel}</div>
                    </div>
                  </div>
                  <h3 className="text-xl mb-1">{testimonial.company}</h3>
                  <p className="text-sm text-white/80">{testimonial.industry} • {testimonial.size}</p>
                </div>

                {/* Quote */}
                <div className="p-6 flex-1 flex flex-col">
                  <Quote className="w-8 h-8 text-[#0060b4] mb-4 opacity-30" />
                  <p className="text-gray-700 leading-relaxed mb-6 flex-1 italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="border-t border-gray-200 pt-4">
                    <div className="text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.title}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Social Proof Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-white border-2 border-[#0060b4]/30 rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl text-[#0060b4] mb-2">500+</div>
              <div className="text-sm text-gray-600">Enterprise Customers</div>
            </div>
            <div>
              <div className="text-4xl text-[#0060b4] mb-2">2M+</div>
              <div className="text-sm text-gray-600">Mailboxes Managed</div>
            </div>
            <div>
              <div className="text-4xl text-[#0060b4] mb-2">5 PB</div>
              <div className="text-sm text-gray-600">Emails Archived</div>
            </div>
            <div>
              <div className="text-4xl text-[#0060b4] mb-2">4.9/5</div>
              <div className="text-sm text-gray-600">Customer Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}