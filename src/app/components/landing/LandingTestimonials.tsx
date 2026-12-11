import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

export function LandingTestimonials() {
  const testimonials = [
    {
      quote: "NetGains transformed our email infrastructure with zero downtime. Their SmartHybrid solution saved us 35% on licensing costs while maintaining enterprise-grade features.",
      author: "Rajesh Kumar",
      role: "CTO",
      company: "TechCorp India",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
    },
    {
      quote: "The DLP solution has been a game-changer for our compliance needs. Real-time threat detection and excellent support from the NetGains team.",
      author: "Priya Sharma",
      role: "Head of IT Security",
      company: "FinServe Solutions",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    },
    {
      quote: "Migration from our legacy system was seamless. The 24/7 support and India-based servers give us peace of mind for data sovereignty.",
      author: "Amit Patel",
      role: "IT Director",
      company: "Manufacturing Plus",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit",
    },
  ];

  return (
    <section id="testimonials-section" className="py-8 sm:py-10 lg:py-12 bg-[#FAFAFA] overflow-visible">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mb-8 sm:mb-10 lg:mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-white text-[#E42527] border border-[#E5E5E5] px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm font-medium shadow-sm">
              <Star className="w-4 h-4 fill-current" />
              <span>Client Success Stories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-[#1A1A1A]">
              Trusted by <span className="text-[#E42527]">Industry Leaders</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it – hear from businesses that have transformed with NetGains
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 h-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.2 }}
                whileHover={{ y: -4, transition: { duration: 0.15 } }}
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-200 h-auto"
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-[#226DB4]/20 mb-4" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#F9B21D] fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-[#4A4A4A] mb-6 italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full bg-gray-200"
                  />
                  <div>
                    <div className="text-base sm:text-lg text-[#1A1A1A]">{testimonial.author}</div>
                    <div className="text-xs sm:text-sm text-[#4A4A4A]">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}