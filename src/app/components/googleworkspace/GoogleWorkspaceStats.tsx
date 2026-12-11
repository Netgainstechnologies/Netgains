export function GoogleWorkspaceStats() {
  const stats = [
    { value: "300K+", label: "Google Workspace Users Powered by NetGains" },
    { value: "99.99%", label: "Uptime SLA Guarantee" },
    { value: "30GB-5TB", label: "Cloud Storage Options" },
    { value: "24/7/365", label: "India-Based Expert Support" }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl mb-2 bg-gradient-to-r from-blue-600 via-green-600 to-yellow-600 bg-clip-text text-transparent font-bold leading-tight">{stat.value}</div>
                <div className="text-sm sm:text-base text-gray-600 leading-relaxed">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleWorkspaceStats;