export function TroveStats() {
  const stats = [
    { value: "10B+", label: "Emails Archived and Searchable" },
    { value: "99.99%", label: "Uptime SLA Guarantee" },
    { value: "<100ms", label: "Average Search Response Time" },
    { value: "10+ Years", label: "Retention Policies Supported" }
  ];

  return (
    <section className="py-16 bg-[rgb(0,96,180)] border-y border-[#0974B0]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2 text-white">{stat.value}</div>
                <div className="text-white opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}