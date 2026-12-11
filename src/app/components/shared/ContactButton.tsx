import { Button } from "../ui/button";
import { Mail, ArrowRight } from "lucide-react";

interface ContactButtonProps {
  productId: string;
  onNavigate?: (page: string) => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "default" | "lg";
  children?: React.ReactNode;
  showIcon?: boolean;
  className?: string;
}

export function ContactButton({
  productId,
  onNavigate,
  variant = "primary",
  size = "default",
  children = "Contact Us",
  showIcon = true,
  className = "",
}: ContactButtonProps) {
  const handleClick = () => {
    if (onNavigate) {
      onNavigate(`contact?service=${productId}`);
    }
  };

  const variantStyles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-orange-600 hover:bg-orange-700 text-white",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
  };

  return (
    <Button
      size={size}
      className={`${variantStyles[variant]} ${className}`}
      onClick={handleClick}
    >
      {showIcon && <Mail className="mr-2 w-4 h-4" />}
      {children}
      {showIcon && <ArrowRight className="ml-2 w-4 h-4" />}
    </Button>
  );
}