import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TeamMemberCardProps {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  email?: string;
  social?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export default function TeamMemberCard({
  id,
  name,
  role,
  bio,
  image,
  email,
  social,
}: TeamMemberCardProps) {
  const { language } = useLanguage();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
        <p className="text-[#0052CC] font-semibold text-sm mb-3">{role}</p>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{bio}</p>

        {/* Social Links */}
        <div className="flex gap-2 mb-4">
          {email && (
            <a
              href={`mailto:${email}`}
              className="p-2 bg-gray-100 hover:bg-[#0052CC] hover:text-white rounded-lg transition-colors"
              title="Email"
            >
              <Mail size={18} />
            </a>
          )}
          {social?.linkedin && (
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-100 hover:bg-[#0052CC] hover:text-white rounded-lg transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          )}
          {social?.github && (
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-100 hover:bg-[#0052CC] hover:text-white rounded-lg transition-colors"
              title="GitHub"
            >
              <Github size={18} />
            </a>
          )}
          {social?.twitter && (
            <a
              href={social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-100 hover:bg-[#0052CC] hover:text-white rounded-lg transition-colors"
              title="Twitter"
            >
              <Twitter size={18} />
            </a>
          )}
        </div>

        {/* View More Button */}
        <Button
          variant="outline"
          className="w-full border-[#0052CC] text-[#0052CC] hover:bg-[#0052CC] hover:text-white"
        >
          {t('common.readMore', language)}
        </Button>
      </div>
    </div>
  );
}
