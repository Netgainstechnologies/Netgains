import { StatCard } from "../shared/StatCard";

export function StatsSection() {
  const stats = [
    { value: "150M+", label: "Emails Delivered Monthly" },
    { value: "99.99%", label: "Uptime SLA" },
    { value: "< 5s", label: "Average Delivery Time" },
    { value: "India-based 24/7", label: "Delivery Expert Support" }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <StatCard 
              key={index} 
              value={stat.value} 
              label={stat.label} 
              accentColor="#F54900" 
            />
          ))}
        </div>
      </div>
    </section>
  );
}