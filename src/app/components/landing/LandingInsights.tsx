import { motion } from "motion/react";
import { BookOpen, ArrowRight, Clock, TrendingUp } from "lucide-react";

interface LandingInsightsProps {
  onNavigate?: (page: string) => void;
}

export function LandingInsights({ onNavigate }: LandingInsightsProps) {
  const insights = [
    // {
    //   category: "Email Security",
    //   title: "How to Avoid Spam Filters in Email Marketing",
    //   excerpt: "Learn the best practices to ensure your emails reach the inbox and avoid being flagged as spam.",
    //   readTime: "5 min read",
    //   color: "text-[#E42527]",
    //   bgColor: "bg-[#FFE8E8]",
    //   borderColor: "border-[#E42527]/20",
    //   slug: "blog?slug=avoid-spam-filters-email-marketing",
    // },
    {
      category: "Best Practices",
      title: "Microsoft 365 vs Google Workspace: Complete Comparison",
      excerpt: "An in-depth comparison to help you choose the right productivity suite for your business.",
      readTime: "8 min read",
      color: "text-[#226DB4]",
      bgColor: "bg-[#E8F1FA]",
      borderColor: "border-[#226DB4]/20",
      slug: "microsoft-365-vs-google-workspace",
    },
    {
      category: "Email Marketing",
      title: "How to Build a High-Quality Email List",
      excerpt: "Discover effective tactics to grow a high-quality email list that drives business results.",
      readTime: "7 min read",
      color: "text-[#089949]",
      bgColor: "bg-[#E6F7EE]",
      borderColor: "border-[#089949]/20",
      slug: "build-email-list",
    },
  ];

  return (
    <section id="insights-section" className="py-8 sm:py-10 lg:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mb-8 sm:mb-10 lg:mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-[#E8F1FA] border border-[#226DB4]/20 text-[#226DB4] px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm font-medium">
              <BookOpen className="w-4 h-4" />
              <span>Latest Insights</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-[#1A1A1A]">
              Expert <span className="text-[#226DB4]">Insights</span> & Resources
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
              Stay ahead with our latest guides, comparisons, and best practices
            </p>
          </motion.div>

          {/* Insights Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10">
            {insights.map((insight, index) => (
              <motion.a
                key={insight.slug}
                href={`/blog/${insight.slug}/`}
                onClick={(event) => {
                  if (onNavigate) {
                    event.preventDefault();
                    onNavigate(`/blog/${insight.slug}/`);
                  }
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.2 }}
                whileHover={{ y: -4, transition: { duration: 0.15 } }}
                className="group bg-white border-2 border-[#E5E5E5] rounded-xl sm:rounded-2xl p-5 sm:p-6 text-left hover:border-[#226DB4]/30 hover:shadow-lg transition-all duration-200"
              >
                {/* Category Badge */}
                <div className={`inline-flex items-center gap-2 ${insight.bgColor} ${insight.color} border ${insight.borderColor} px-3 py-1 rounded-full text-xs font-semibold mb-4`}>
                  <TrendingUp className="w-3 h-3" />
                  <span>{insight.category}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#226DB4] transition-colors duration-150">
                  {insight.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm sm:text-base text-[#5A5A5A] mb-4 line-clamp-3 leading-relaxed">
                  {insight.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#7A7A7A]">
                    <Clock className="w-4 h-4" />
                    <span>{insight.readTime}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#9A9A9A] group-hover:text-[#226DB4] group-hover:translate-x-1 transition-all duration-150" />
                </div>
              </motion.a>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center"
          >
            <motion.a
              href="/blog/"
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault();
                  onNavigate('blog');
                }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="bg-[#226DB4] text-white px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] rounded-xl font-semibold hover:bg-[#1B5A94] transition-all duration-150 shadow-md inline-flex items-center gap-2"
            >
              View All Articles
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
