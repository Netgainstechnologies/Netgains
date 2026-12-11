import { StatCard } from "../shared/StatCard";

const stats = [
  {
    value: "99.99%",
    label: "Threat Detection Rate"
  },
  {
    value: "Zero",
    label: "MX Record Changes"
  },
  {
    value: "< 5min",
    label: "Deployment Time"
  },
  {
    value: "24/7",
    label: "Real-Time Protection"
  }
];

export function Stats() {
  return (
    <section className="py-6 sm:py-8 md:py-10 lg:py-12 bg-gradient-to-br from-[#bad3c1]/30 via-[#bad3c1]/20 to-white border-y border-[#bad3c1]/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <StatCard 
              key={index} 
              value={stat.value} 
              label={stat.label} 
              accentColor="#11a958" 
            />
          ))}
        </div>
      </div>
    </section>
  );
}