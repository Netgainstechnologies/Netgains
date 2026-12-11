import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accentColor?: string;
  borderColor?: string;
}

export function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  accentColor = "#0060b4",
  borderColor
}: FeatureCardProps) {
  const border = borderColor || accentColor + "40";
  
  return (
    <div 
      className="border-2 rounded-xl hover:shadow-xl transition-all duration-150 bg-white group p-4 sm:p-5"
      style={{ borderColor: border }}
    >
      <div 
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-150"
        style={{ backgroundColor: accentColor }}
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
      </div>
      <h3 className="text-base sm:text-lg mb-2 text-gray-900 font-bold leading-snug">
        {title}
      </h3>
      <p className="text-gray-700 leading-relaxed text-xs sm:text-sm">
        {description}
      </p>
    </div>
  );
}
