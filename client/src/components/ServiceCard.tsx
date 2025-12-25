import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  onRequest?: () => void;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  onRequest,
}: ServiceCardProps) {
  const { language } = useLanguage();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 h-full flex flex-col hover:border-[#0052CC] border-2 border-transparent">
      {/* Icon */}
      <div className="w-14 h-14 bg-gradient-to-br from-[#0052CC] to-[#FF4444] rounded-lg flex items-center justify-center mb-4">
        <Icon size={28} className="text-white" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 flex-1">{description}</p>

      {/* Features */}
      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
            <span className="text-[#FF4444] font-bold mt-1">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Button */}
      <Button
        onClick={onRequest}
        className="w-full bg-[#0052CC] hover:bg-[#003d99] text-white font-semibold"
      >
        {t('services.requestService', language)}
      </Button>
    </div>
  );
}
