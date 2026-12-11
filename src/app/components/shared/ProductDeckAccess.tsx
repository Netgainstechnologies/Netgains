import { FileText } from 'lucide-react';
import { Button } from '../ui/button';

interface ProductDeckAccessProps {
  pdfUrl: string;
  label?: string;
  buttonText?: string;
  accentColor?: string;
  hoverBgColor?: string;
  hoverTextColor?: string;
}

export function ProductDeckAccess({ 
  pdfUrl, 
  label = "Product Deck",
  buttonText = "View & Download",
  accentColor = "#0060b4",
  hoverBgColor = "#E8F4FC",
  hoverTextColor = "#004a8f"
}: ProductDeckAccessProps) {
  const handleClick = () => {
    window.open(pdfUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-4">
      <span className="text-sm text-gray-600">{label}</span>
      <Button
        size="sm"
        variant="outline"
        className="border transition-all duration-200 w-full sm:w-auto"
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
  );
}