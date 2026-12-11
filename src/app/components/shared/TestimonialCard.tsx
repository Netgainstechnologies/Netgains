import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  accentColor?: string;
  borderColor?: string;
}

export function TestimonialCard({ 
  quote, 
  author, 
  role, 
  company, 
  accentColor = "#0060b4",
  borderColor
}: TestimonialCardProps) {
  const border = borderColor || accentColor + "30";
  const bgGradient = accentColor + "10";
  
  return (
    <div 
      className="border-2 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-xl transition-all duration-150 p-5 sm:p-6 md:p-8"
      style={{ borderColor: border }}
    >
      <div 
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4 shadow-md"
        style={{ backgroundColor: accentColor }}
      >
        <Quote className="w-6 h-6 sm:w-7 sm:h-7 text-white" aria-hidden="true" />
      </div>
      
      <p className="text-base sm:text-lg md:text-xl text-gray-900 mb-5 sm:mb-6 leading-relaxed font-medium">
        "{quote}"
      </p>
      
      <div className="border-t-2 pt-3 sm:pt-4" style={{ borderColor: border }}>
        <div className="text-sm sm:text-base text-gray-900 font-semibold">{author}</div>
        <div className="text-xs sm:text-sm text-gray-600">{role} • {company}</div>
      </div>
    </div>
  );
}
