import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { ArrowRight, ArrowLeft } from 'lucide-react';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  status: 'active' | 'completed' | 'planning';
}

export default function ProjectCard({
  id,
  title,
  description,
  image,
  category,
  status,
}: ProjectCardProps) {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    planning: 'bg-yellow-100 text-yellow-800',
  };

  const statusLabels = {
    ar: { active: 'جاري', completed: 'مكتمل', planning: 'قيد التخطيط' },
    en: { active: 'Active', completed: 'Completed', planning: 'Planning' },
  };

  return (
    <Link href={`/projects/${id}`}>
      <a className="group block h-full">
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col hover:translate-y-[-4px]">
          {/* Image */}
          <div className="relative h-48 overflow-hidden bg-gray-200">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} px-3 py-1 rounded-full text-sm font-semibold ${statusColors[status]}`}>
              {statusLabels[language][status]}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex-1 flex flex-col">
            <div className="mb-2">
              <span className="text-xs font-semibold text-[#0052CC] uppercase tracking-wide">
                {category}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0052CC] transition-colors">
              {title}
            </h3>
            <p className="text-gray-600 text-sm mb-4 flex-1">{description}</p>

            {/* Footer */}
            <div className="flex items-center text-[#0052CC] font-semibold group-hover:gap-2 gap-1 transition-all">
              <span>{t('common.readMore', language)}</span>
              <Arrow size={18} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </a>
    </Link>
  );
}
