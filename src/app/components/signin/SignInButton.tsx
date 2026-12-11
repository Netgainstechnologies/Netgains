import { LucideIcon } from 'lucide-react';

interface SignInButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function SignInButton({ 
  children, 
  onClick, 
  variant = 'primary',
  icon: Icon,
  iconPosition = 'right',
  disabled = false,
  loading = false,
  fullWidth = false,
  className = ''
}: SignInButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'bg-[#0060b4] hover:bg-[#004d95] text-white shadow-md hover:shadow-lg active:scale-[0.98]',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-900',
    outline: 'border-2 border-[#0060b4] text-[#0060b4] hover:bg-blue-50'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles[variant]} ${widthClass} ${className}`}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-5 h-5" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-5 h-5" />}
    </button>
  );
}
