const stats = [
  {
    value: "99.9%",
    label: "Data Leak Prevention Rate"
  },
  {
    value: "60+",
    label: "Data Types Detected"
  },
  {
    value: "< 1ms",
    label: "Real-Time Scanning"
  },
  {
    value: "24/7",
    label: "Continuous Monitoring"
  }
];

export function Stats() {
  return (
    <section className="py-8 sm:py-10 md:py-12 lg:py-14 bg-[#F2F7FB]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl mb-2 font-bold leading-tight text-gray-900">{stat.value}</div>
              <div className="text-sm sm:text-base text-gray-700 leading-relaxed">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}