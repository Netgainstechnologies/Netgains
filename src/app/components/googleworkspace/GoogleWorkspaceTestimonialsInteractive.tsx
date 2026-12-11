import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Star, Quote } from "lucide-react";
import { motion, useInView } from "motion/react";

export function GoogleWorkspaceTestimonialsInteractive() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const testimonials = [
    {
      name: "Rajesh Sharma",
      role: "CTO, TechStart Solutions",
      company: "150 users",
      content: "NetGains made our migration from Office 365 to Google Workspace seamless. Their support team was available 24/7 and resolved every query within hours. Unlike typical Google partners, they actually understand the technical details.",
      rating: 5,
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Priya Desai",
      role: "IT Manager, Retail Chain",
      company: "500 users",
      content: "We switched to Google Workspace through NetGains and haven't looked back. The cost savings are significant, and their SpamFence security add-on provides better protection than what we had with our previous provider.",
      rating: 5,
      color: "from-green-500 to-green-600"
    },
    {
      name: "Amit Patel",
      role: "Founder, Digital Agency",
      company: "50 users",
      content: "Most Google partners just sell licenses and disappear. NetGains provides genuine support — they helped us with custom domain setup, user training, and even optimized our Drive structure. It's like having an in-house IT team.",
      rating: 5,
      color: "from-yellow-500 to-yellow-600"
    },
    {
      name: "Sneha Reddy",
      role: "HR Director, Manufacturing Co.",
      company: "300 users",
      content: "The migration guarantee was real — zero data loss, no downtime. Our users barely noticed the transition. NetGains handled all coordination with Google when we needed specialized support for compliance requirements.",
      rating: 5,
      color: "from-red-500 to-red-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-blue-50/20 to-white relative overflow-visible md:overflow-hidden">
      {/* Animated background */}
      <motion.div 
        className="absolute top-20 left-0 w-96 h-96 bg-green-200 rounded-full opacity-10 blur-3xl hidden md:block"
        animate={{
          scale: [1, 1.2, 1],
          x: [-50, 50, -50],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div whileHover={{ scale: 1.05 }}>
              <Badge className="bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-green-200 hover:bg-gradient-to-r hover:from-blue-100 hover:to-green-100 mb-4">
                Customer Success Stories
              </Badge>
            </motion.div>
            <h2 className="text-4xl md:text-5xl mb-6">
              Trusted by 300K+ Users Across India
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See why businesses choose NetGains for their Google Workspace deployment
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {testimonials.map((testimonial, index) => {
              const isHovered = hoveredCard === index;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onHoverStart={() => setHoveredCard(index)}
                  onHoverEnd={() => setHoveredCard(null)}
                >
                  <Card className="border-2 transition-all h-full relative overflow-hidden group">
                    <CardContent className="pt-6">
                      {/* Quote Icon Background */}
                      <motion.div
                        className="absolute top-4 right-4 opacity-5"
                        animate={{
                          scale: isHovered ? 1.2 : 1,
                          rotate: isHovered ? 15 : 0
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <Quote className="w-24 h-24 text-green-600" />
                      </motion.div>

                      {/* Star Rating */}
                      <div className="flex gap-1 mb-4 relative z-10">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + i * 0.05, type: "spring" }}
                            whileHover={{ scale: 1.2, rotate: 360 }}
                          >
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Content */}
                      <motion.p 
                        className="text-gray-700 mb-6 italic relative z-10"
                        whileHover={{ x: 5 }}
                      >
                        "{testimonial.content}"
                      </motion.p>

                      {/* Author Info */}
                      <div className="flex items-center gap-4 relative z-10">
                        <motion.div 
                          className={`w-12 h-12 bg-gradient-to-br ${testimonial.color} rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-lg`}
                          whileHover={{ 
                            scale: 1.2, 
                            rotate: 360,
                            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)"
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          <span className="text-xl font-medium">{testimonial.name.charAt(0)}</span>
                        </motion.div>
                        <div>
                          <p className="text-gray-900 font-medium">{testimonial.name}</p>
                          <p className="text-sm text-gray-600">{testimonial.role}</p>
                          <p className="text-xs text-gray-500">{testimonial.company}</p>
                        </div>
                      </div>

                      {/* Hover Border Effect */}
                      <motion.div
                        className={`absolute inset-0 border-2 rounded-lg pointer-events-none`}
                        style={{
                          borderColor: isHovered ? "rgb(34, 197, 94)" : "transparent"
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
          >
            <Card className="bg-[#e3f2f9] border-2 border-blue-200">
              <CardContent className="pt-6 text-center">
                <div className="max-w-3xl mx-auto">
                  <h3 className="text-2xl mb-6">Join Hundreds of Happy Businesses</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                    {[
                      { value: "4.9", suffix: "/5", label: "Customer Rating" },
                      { value: "300", suffix: "K+", label: "Active Users" },
                      { value: "2000", suffix: "+", label: "Businesses" },
                      { value: "99.9", suffix: "%", label: "Uptime" }
                    ].map((stat, idx) => (
                      <AnimatedStat key={idx} stat={stat} index={idx} />
                    ))}
                  </div>
                  <motion.p 
                    className="text-gray-600"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    NetGains has been managing Google Workspace deployments for 15+ years with proven expertise in enterprise migrations and support.
                  </motion.p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AnimatedStat({ stat, index }: { stat: { value: string; suffix: string; label: string }; index: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const targetValue = parseFloat(stat.value);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = targetValue / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, targetValue);
      setCount(current);

      if (step >= steps) {
        clearInterval(timer);
        setCount(targetValue);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, targetValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, type: "spring" }}
      whileHover={{ scale: 1.1, y: -5 }}
    >
      <div className="text-3xl text-green-600 mb-1 font-light">
        {count.toFixed(stat.value.includes(".") ? 1 : 0)}{stat.suffix}
      </div>
      <div className="text-sm text-gray-600">{stat.label}</div>
    </motion.div>
  );
}

export default GoogleWorkspaceTestimonialsInteractive;