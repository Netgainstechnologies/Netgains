import { AnchorHTMLAttributes, ReactNode } from "react";

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "default" | "button" | "nav";
  accentColor?: string;
  children: ReactNode;
}

export function Link({
  variant = "default",
  accentColor = "#0060b4",
  children,
  className = "",
  ...props
}: LinkProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case "button":
        return "inline-flex items-center justify-center px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity duration-100 min-h-[48px]";
      case "nav":
        return "text-gray-700 hover:text-gray-900 transition-colors duration-100 font-medium";
      case "default":
      default:
        return "hover:opacity-80 transition-opacity duration-100";
    }
  };

  const variantClasses = getVariantClasses();
  
  const style = variant === "button" 
    ? { backgroundColor: accentColor }
    : variant === "default"
    ? { color: accentColor }
    : undefined;

  return (
    <a
      className={`${variantClasses} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </a>
  );
}
