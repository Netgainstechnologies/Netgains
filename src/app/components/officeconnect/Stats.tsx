export function OfficeConnectStats() {
  const stats = [
    { label: "Email Uptime", value: "99.9%", subtext: "SLA Guaranteed" },
    { label: "Active Users", value: "50K+", subtext: "Trusted Worldwide" },
    { label: "Support Response", value: "<15min", subtext: "Average Time" },
    { label: "Data Center", value: "Mumbai", subtext: "Co-located at NTT, on NetGains FlexCloud" }
  ];

  return (
    <section className="py-12 md:py-16 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-xl hover:bg-blue-50 transition-colors duration-200"
              >
                <div className="text-3xl md:text-4xl lg:text-5xl mb-2 text-blue-900">{stat.value}</div>
                <div className="text-sm md:text-base text-gray-600">{stat.label}</div>
                <div className="text-xs md:text-sm text-gray-500">{stat.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
