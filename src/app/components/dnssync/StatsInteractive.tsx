import { useState, useEffect, useRef } from "react";
import { Server, Zap, Shield, Globe } from "lucide-react";
import { motion, useInView } from "motion/react";

export function StatsInteractive() {
  const stats = [
    {
      icon: Server,
      value: 99.99,
      suffix: "%",
      label: "Platform Uptime",
      description: "Enterprise-grade reliability with redundant infrastructure",
      color: "#0060b4"
    },
    {
      icon: Zap,
      value: 100,
      prefix: "<",
      suffix: "ms",
      label: "Sync Latency",
      description: "Near-instant DNS record propagation across providers",
      color: "#0060b4"
    },
    {
      icon: Shield,
      value: 500,
      suffix: "+",
      label: "Enterprise Customers",
      description: "Trusted by Fortune 500 and leading technology companies",
      color: "#0060b4"
    },
    {
      icon: Globe,
      value: 50000,
      suffix: "+",
      label: "Domains Managed",
      description: "Managing critical DNS infrastructure worldwide",
      color: "#0060b4",
      format: (val: number) => `${(val / 1000).toFixed(0)}K`
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <AnimatedStatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface StatCardProps {
  stat: {
    icon: any;
    value: number;
    prefix?: string;
    suffix?: string;
    label: string;
    description: string;
    color: string;
    format?: (val: number) => string;
  };
  index: number;
}

function AnimatedStatCard({ stat, index }: StatCardProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const Icon = stat.icon;

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = stat.value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, stat.value);
      setCount(current);

      if (step >= steps) {
        clearInterval(timer);
        setCount(stat.value);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-2 border-gray-100 hover:border-cyan-200 hover:shadow-xl transition-all duration-150 text-center group"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <div 
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md"
        style={{ backgroundColor: stat.color }}
      >
        <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" aria-hidden="true" />
      </div>
      
      <div className="text-3xl sm:text-4xl text-gray-900 mb-2 leading-tight">
        {stat.prefix}
        {stat.format ? stat.format(count) : count.toFixed(stat.value % 1 !== 0 ? 2 : 0)}
        {stat.suffix}
      </div>
      
      <div className="text-base sm:text-lg text-gray-900 mb-2 font-medium">
        {stat.label}
      </div>
      
      <div className="text-xs sm:text-sm text-gray-600">
        {stat.description}
      </div>

      {/* Progress bar removed for cleaner flat design */}
    </motion.div>
  );
}