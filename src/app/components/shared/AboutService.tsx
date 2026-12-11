import { CheckCircle2, Info } from "lucide-react";

interface AboutServiceProps {
  title: string;
  description: string;
  keyPoints: string[];
  accentColor?: string;
  imagePlaceholder?: string;
}

export function AboutService({
  title,
  description,
  keyPoints,
  accentColor = "#0060b4",
  imagePlaceholder
}: AboutServiceProps) {
  // Split description into two paragraphs at the middle sentence/period for mobile
  const splitDescription = () => {
    const sentences = description.split('. ');
    const midPoint = Math.ceil(sentences.length / 2);
    const firstPart = sentences.slice(0, midPoint).join('. ') + (midPoint < sentences.length ? '.' : '');
    const secondPart = sentences.slice(midPoint).join('. ');
    return { firstPart, secondPart };
  };

  const { firstPart, secondPart } = splitDescription();

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <div 
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-5 sm:mb-6 border shadow-sm backdrop-blur-sm transition-all duration-150 hover:shadow-md" 
              style={{ 
                backgroundColor: accentColor + "08",
                borderColor: accentColor + "30"
              }}
            >
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: accentColor + "15" }}
              >
                <Info className="w-4 h-4" style={{ color: accentColor }} aria-hidden="true" />
              </div>
              <span className="text-sm sm:text-base font-semibold" style={{ color: accentColor }}>About This Service</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-5 text-gray-900 leading-tight max-w-4xl mx-auto">
              {title}
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            {/* Content */}
            <div>
              <div className="mb-8 sm:mb-10">
                <p className="text-base sm:text-xl text-gray-700 font-normal leading-[1.6] text-justify hyphens-auto" style={{ letterSpacing: '-0.003em', textJustify: 'inter-word', wordSpacing: '0.05em' }}>
                  {firstPart}
                </p>
                <p className="text-base sm:text-xl text-gray-700 font-normal leading-[1.6] text-justify hyphens-auto mt-4" style={{ letterSpacing: '-0.003em', textJustify: 'inter-word', wordSpacing: '0.05em' }}>
                  {secondPart}
                </p>
              </div>

              {/* Key Points */}
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                {keyPoints.map((point, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-150 hover:border-gray-200"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: accentColor }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed flex-1 pt-1.5 text-left">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}