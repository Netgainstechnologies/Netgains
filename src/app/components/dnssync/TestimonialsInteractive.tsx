import { useState } from "react";
import { Star, Building2, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function TestimonialsInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "DNSSync eliminated our DNS as a single point of failure. When Route53 had issues last quarter, our services stayed online thanks to automatic failover to Cloudflare. This platform paid for itself in the first incident.",
      author: "Sarah Chen",
      role: "VP of Infrastructure",
      company: "Global SaaS Platform",
      industry: "Technology",
      rating: 5,
      color: "#0060b4"
    },
    {
      quote: "As an MSP managing 200+ client domains, DNSSync transformed our operations. We went from juggling multiple provider consoles to managing everything from one dashboard. The white-label portal is a game-changer for client delivery.",
      author: "Michael Rodriguez",
      role: "CTO",
      company: "CloudTech Solutions",
      industry: "Managed Services",
      rating: 5,
      color: "#0060b4"
    },
    {
      quote: "The GitOps integration is exactly what we needed. DNS changes now go through our standard PR review process, giving us the same rigor we have for code deployments. No more cowboy DNS changes in production.",
      author: "Emily Johnson",
      role: "Director of Platform Engineering",
      company: "FinanceFlow Inc.",
      industry: "Financial Services",
      rating: 5,
      color: "#0060b4"
    },
    {
      quote: "DNSSync's multi-provider orchestration gave us the confidence to migrate from our legacy DNS provider with zero downtime. The migration tools made what could have been a nightmare into a smooth weekend project.",
      author: "David Kumar",
      role: "Senior DevOps Engineer",
      company: "E-Commerce Leader",
      industry: "Retail",
      rating: 5,
      color: "#0060b4"
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Subtle Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-[#E8F4FC]/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-10 sm:mb-12 lg:mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-sm"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.15 }}
            >
              <Star className="w-4 h-4" />
              <span>Customer Success Stories</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Trusted by Infrastructure Teams
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from enterprise teams who rely on DNSSync for mission-critical DNS infrastructure
            </p>
          </motion.div>

          {/* Featured Testimonial Carousel */}
          <div className="mb-10 sm:mb-12">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl border-2 border-[#E8F4FC] relative overflow-hidden"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.15 }}
                >
                  {/* Quote Icon */}
                  <motion.div
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 opacity-10 pointer-events-none"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Quote className="w-24 h-24 sm:w-32 sm:h-32 text-cyan-600" />
                  </motion.div>

                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-5 sm:mb-6">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1, type: "spring", duration: 0.15 }}
                      >
                        <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-gray-700 mb-6 sm:mb-8 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed relative z-10">
                    "{testimonials[activeIndex].quote}"
                  </blockquote>

                  {/* Author Info - Flat Icon */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div 
                      className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg"
                      style={{ backgroundColor: testimonials[activeIndex].color }}
                    >
                      <Building2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-base sm:text-lg md:text-xl text-gray-900 font-medium">{testimonials[activeIndex].author}</div>
                      <div className="text-xs sm:text-sm text-gray-600">{testimonials[activeIndex].role}</div>
                      <div className="text-xs sm:text-sm text-cyan-600 font-medium">{testimonials[activeIndex].company}</div>
                      <div className="text-xs text-gray-500 mt-1">{testimonials[activeIndex].industry}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              <motion.button
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 transition-colors duration-150"
                onClick={prevTestimonial}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.15 }}
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>
              <motion.button
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 transition-colors duration-150"
                onClick={nextTestimonial}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.15 }}
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6 sm:mt-8">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  className={`h-2 rounded-full transition-all duration-150 ${
                    index === activeIndex ? 'w-8 bg-cyan-600' : 'w-2 bg-gray-300'
                  }`}
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                />
              ))}
            </div>
          </div>

          {/* All Testimonials Grid */}
          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8 mb-10 sm:mb-12">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                className={`bg-white rounded-2xl p-5 sm:p-6 shadow-lg border-2 cursor-pointer transition-all duration-150 ${
                  index === activeIndex ? 'border-cyan-300' : 'border-gray-100 hover:border-cyan-200'
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.15 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setActiveIndex(index)}
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-gray-700 mb-4 text-xs sm:text-sm leading-relaxed line-clamp-3">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author Info - Flat Icons */}
                <div className="flex items-start gap-2 sm:gap-3 pt-3 sm:pt-4 border-t-2 border-gray-100">
                  <div 
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: testimonial.color }}
                  >
                    <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-gray-900 font-medium text-xs sm:text-sm">{testimonial.author}</div>
                    <div className="text-xs text-gray-600">{testimonial.role}</div>
                    <div className="text-xs text-cyan-600">{testimonial.company}</div>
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