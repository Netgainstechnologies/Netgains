interface StatCardProps {
  value: string;
  label: string;
  accentColor?: string;
}

export function StatCard({ value, label, accentColor = "#0060b4" }: StatCardProps) {
  return (
    <div 
      className="text-center bg-white rounded-xl p-4 sm:p-5 md:p-6 shadow-md border-2 hover:shadow-lg transition-all duration-150 group"
      style={{ borderColor: accentColor + "80" }}
    >
      <div 
        className="text-2xl sm:text-3xl md:text-4xl mb-2 font-bold group-hover:scale-105 transition-transform duration-150 leading-tight"
        style={{ color: accentColor }}
      >
        {value}
      </div>
      <div className="text-gray-700 font-medium text-xs sm:text-sm md:text-base leading-relaxed">
        {label}
      </div>
    </div>
  );
}
