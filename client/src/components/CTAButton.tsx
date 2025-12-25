import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface CTAButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  className?: string;
}

export default function CTAButton({
  children,
  onClick,
  href,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  className = '',
}: CTAButtonProps) {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const buttonClass = `
    ${variant === 'primary' ? 'bg-[#0052CC] hover:bg-[#003d99] text-white' : ''}
    ${variant === 'secondary' ? 'bg-[#FF4444] hover:bg-[#e63333] text-white' : ''}
    ${variant === 'outline' ? 'border-2 border-[#0052CC] text-[#0052CC] hover:bg-[#0052CC] hover:text-white' : ''}
    ${size === 'sm' ? 'px-4 py-2 text-sm' : ''}
    ${size === 'md' ? 'px-6 py-3 text-base' : ''}
    ${size === 'lg' ? 'px-8 py-4 text-lg' : ''}
    block text-center font-semibold rounded-lg
    transition-all duration-300
    flex items-center justify-center gap-1
    ${className}
  `;

  if (href) {
    return (
      <a href={href} className={buttonClass}>
        {showArrow && <Arrow size={20} />}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={buttonClass}>
      {showArrow && <Arrow size={20} />}
      {children}
    </button>
  );
}
