import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  accentColor?: string;
  children: ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  accentColor = "#0060b4",
  children,
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  // Size classes - ensure 44-48px minimum touch targets
  const sizeClasses = {
    sm: "px-4 py-2 text-sm min-h-[44px]",
    md: "px-6 py-3 text-base min-h-[48px]",
    lg: "px-8 py-4 text-lg min-h-[52px]"
  };

  // Variant styles
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "text-white font-medium hover:opacity-90 shadow-sm";
      case "secondary":
        return "bg-gray-100 text-gray-900 font-medium hover:bg-gray-200";
      case "outline":
        return "bg-transparent text-gray-900 font-medium border-2 hover:bg-gray-50";
      case "ghost":
        return "bg-transparent text-gray-700 hover:bg-gray-100";
      default:
        return "";
    }
  };

  const widthClass = fullWidth ? "w-full" : "";
  
  // Use CSS transitions only (no JS animations)
  const baseClasses = "inline-flex items-center justify-center rounded-lg transition-all duration-100 active:scale-[0.98]";
  
  const variantClasses = getVariantClasses();
  const sizeClass = sizeClasses[size];

  const style = variant === "primary" || variant === "outline" 
    ? { 
        backgroundColor: variant === "primary" ? accentColor : "transparent",
        borderColor: variant === "outline" ? accentColor : "transparent",
        color: variant === "outline" ? accentColor : undefined
      }
    : undefined;

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${sizeClass} ${widthClass} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}
