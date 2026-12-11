import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export function CustomerSuccessFlexCloud() {
  const testimonials = [
    {
      quote: "FlexCloud transformed our infrastructure operations. The fully managed services mean our team can focus on building products instead of managing servers. The 99.99% uptime SLA isn't just a promise—it's reality.",
      author: "Sarah Chen",
      role: "CTO",
      company: "TechFlow Solutions",
      rating: 5,
    },
    {
      quote: "Migrating to FlexCloud was seamless. Their team handled everything, and the HA/DR services give us complete peace of mind. We've had zero unplanned downtime in 18 months.",
      author: "Michael Rodriguez",
      role: "VP of Engineering",
      company: "DataStream Inc",
      rating: 5,
    },
    {
      quote: "The security and compliance features are outstanding. FlexCloud's SOC 2 certification and HIPAA compliance were critical for our healthcare platform. Their support team is incredibly responsive.",
      author: "Dr. Emily Thompson",
      role: "Head of Technology",
      company: "MedConnect",
      rating: 5,
    },
    {
      quote: "We handle millions of transactions daily. FlexCloud's load balancing and auto-scaling capabilities ensure our platform performs flawlessly during peak periods. Best infrastructure decision we've made.",
      author: "James Park",
      role: "Infrastructure Lead",
      company: "PayNext",
      rating: 5,
    },
    {
      quote: "The multicloud management service saved us countless hours. FlexCloud manages our AWS and Azure resources seamlessly, providing unified monitoring and cost optimization across both platforms.",
      author: "Lisa Anderson",
      role: "Cloud Architect",
      company: "CloudScale Ventures",
      rating: 5,
    },
    {
      quote: "Their backup and disaster recovery services are enterprise-grade. We tested our DR plan last quarter—full recovery in under 45 minutes. That's the reliability our business demands.",
      author: "Robert Kim",
      role: "Director of IT",
      company: "SecureBank",
      rating: 5,
    },
  ];

  return (
    <section className="section-spacing-md bg-white">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-6 text-gray-900">
            Customer Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See what our customers say about their experience with FlexCloud Platform 
            and our fully managed infrastructure services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all"
            >
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-indigo-600" />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <div className="font-semibold text-gray-900">
                  {testimonial.author}
                </div>
                <div className="text-sm text-gray-600">
                  {testimonial.role}
                </div>
                <div className="text-sm text-indigo-600 font-medium">
                  {testimonial.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}