import { LucideIcon, CheckCircle2 } from "lucide-react";

interface FeatureCardWithListProps {
  icon: LucideIcon;
  title: string;
  description: string;
  benefits?: string[];
  accentColor?: string;
  borderColor?: string;
}

export function FeatureCardWithList({ 
  icon: Icon, 
  title, 
  description, 
  benefits,
  accentColor = "#0060b4",
  borderColor
}: FeatureCardWithListProps) {
  const border = borderColor || accentColor + "30";
  const bgColor = accentColor + "10";
  
  return (
    <div 
      className="border-2 bg-white rounded-xl hover:shadow-lg transition-all duration-150 p-4 sm:p-6"
      style={{ borderColor: border }}
    >
      <div 
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4"
        style={{ backgroundColor: bgColor }}
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: accentColor }} aria-hidden="true" />
      </div>
      
      <h3 className="text-lg sm:text-xl mb-2 text-gray-900 font-bold leading-snug">
        {title}
      </h3>
      
      <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3 sm:mb-4">
        {description}
      </p>
      
      {benefits && benefits.length > 0 && (
        <ul className="space-y-2">
          {benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
              <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
