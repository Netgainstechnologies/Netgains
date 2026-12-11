import { FileText } from 'lucide-react';
import { Button } from '../ui/button';

interface PageAssetAccessProps {
  title: string;
  description: string;
  fileUrl: string;
  buttonText?: string;
  accentColor?: string;
  hoverBgColor?: string;
  hoverTextColor?: string;
}

export function PageAssetAccess({ 
  title,
  description,
  fileUrl,
  buttonText = "View Presentation",
  accentColor = "#0060b4",
  hoverBgColor = "#EAF4FB",
  hoverTextColor = "#004d8f"
}: PageAssetAccessProps) {
  const handleClick = () => {
    window.open(fileUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 mb-10 shadow-sm">
      <h2 className="text-2xl sm:text-3xl text-gray-900 mb-3 text-center">
        {title}
      </h2>
      <p className="text-sm sm:text-base text-gray-600 mb-6 text-center max-w-2xl mx-auto">
        {description}
      </p>
      <div className="flex justify-center">
        <Button
          size="default"
          variant="outline"
          className="border transition-all duration-200"
          style={{
            borderColor: `${accentColor}66`,
            color: accentColor,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = hoverBgColor;
            e.currentTarget.style.borderColor = `${accentColor}99`;
            e.currentTarget.style.color = hoverTextColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.borderColor = `${accentColor}66`;
            e.currentTarget.style.color = accentColor;
          }}
          onClick={handleClick}
        >
          <FileText className="w-4 h-4 mr-2" />
          {buttonText}
        </Button>
      </div>
    </div>
  );
}
