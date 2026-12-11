import { StatCard } from "../shared/StatCard";

export function Microsoft365Stats() {
  const stats = [
    { label: "Active Microsoft 365 Users", value: "500K+", subtext: "Growing Daily" },
    { label: "Email Uptime SLA", value: "99.9%", subtext: "Guaranteed" },
    { label: "Support Response Time", value: "<15min", subtext: "Average" },
    { label: "Data Centers", value: "India", subtext: "Mumbai & Pune" }
  ];

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <StatCard 
                key={index} 
                value={stat.value} 
                label={stat.label} 
                subtext={stat.subtext}
                accentColor="#0060b4" 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}