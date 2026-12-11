interface SectionHeaderProps {
  badge?: {
    icon?: React.ComponentType<{ className?: string }>;
    text: string;
  };
  title: string;
  subtitle?: string;
  accentColor?: string;
  centered?: boolean;
}

export function SectionHeader({ 
  badge, 
  title, 
  subtitle, 
  accentColor = "#0060b4",
  centered = true 
}: SectionHeaderProps) {
  const textAlign = centered ? "text-center" : "text-left";
  const margins = centered ? "mx-auto" : "";

  return (
    <div className={`${textAlign} mb-8 sm:mb-10 lg:mb-12`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 sm:mb-5 border-2 ${centered ? "" : "mb-4"}`} 
          style={{ 
            backgroundColor: accentColor + "10",
            borderColor: accentColor + "30"
          }}
        >
          {badge.icon && <badge.icon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: accentColor }} aria-hidden="true" />}
          <span className="text-sm sm:text-base font-medium" style={{ color: accentColor }}>
            {badge.text}
          </span>
        </div>
      )}
      
      <h2 className={`text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 font-bold leading-tight max-w-4xl ${margins}`}>
        {title}
      </h2>
      
      {subtitle && (
        <p className={`text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl ${margins} leading-relaxed`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
