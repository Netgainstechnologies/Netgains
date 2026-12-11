import { useState, useEffect, useRef } from "react";
import { Users, Shield, HardDrive, Headphones } from "lucide-react";
import { motion, useInView } from "motion/react";

export function GoogleWorkspaceStatsInteractive() {
  const stats = [
    { 
      value: 300000, 
      suffix: "+",
      label: "Google Workspace Users Powered by NetGains",
      icon: Users,
      color: "#4285F4",
      format: (val: number) => `${Math.floor(val / 1000)}K`
    },
    { 
      value: 99.99, 
      suffix: "%",
      label: "Uptime SLA Guarantee",
      icon: Shield,
      color: "#4285F4"
    },
    { 
      value: "30GB-5TB", 
      label: "Cloud Storage Options",
      icon: HardDrive,
      color: "#4285F4",
      isText: true
    },
    { 
      value: "24/7/365", 
      label: "India-Based Expert Support",
      icon: Headphones,
      color: "#4285F4",
      isText: true
    }
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-white via-gray-50 to-white border-y border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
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
    value: number | string;
    suffix?: string;
    label: string;
    icon: any;
    color: string;
    isText?: boolean;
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
    if (!isInView || stat.isText) return;

    const duration = 2000;
    const steps = 60;
    const targetValue = typeof stat.value === 'number' ? stat.value : 0;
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
  }, [isInView, stat.value, stat.isText]);

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      {/* Icon */}
      <div
        className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center shadow-md"
        style={{ backgroundColor: stat.color }}
      >
        <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" aria-hidden="true" />
      </div>

      {/* Value */}
      <div className="text-2xl sm:text-3xl mb-2 text-gray-900 leading-tight">
        {stat.isText 
          ? stat.value 
          : `${stat.format ? stat.format(count) : count.toFixed(stat.value % 1 !== 0 ? 2 : 0)}${stat.suffix || ''}`
        }
      </div>

      {/* Label */}
      <div className="text-gray-600 text-xs sm:text-sm px-2 leading-relaxed">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default GoogleWorkspaceStatsInteractive;