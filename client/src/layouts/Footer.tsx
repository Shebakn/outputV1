import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { BRAND, NAVIGATION, SOCIAL_LINKS, CONTACT } from '@/config/constants';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Instagram,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function Footer() {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand Section */}
          <Reveal delay={0}>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0052CC] to-[#FF4444] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">OP</span>
                </div>
                <h3 className="text-xl font-bold">{BRAND.name}</h3>
              </div>

              <p className="text-gray-400 text-sm">
                {BRAND.description}
              </p>

              <div className="flex gap-4 mt-4">
                <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4444] transition-colors">
                  <Twitter size={20} />
                </a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4444] transition-colors">
                  <Github size={20} />
                </a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4444] transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4444] transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Navigation Links */}
          <Reveal delay={120}>
            <div>
              <h4 className="font-bold mb-4 text-lg">
                {language === 'ar' ? 'الروابط السريعة' : 'Quick Links'}
              </h4>
              <ul className="space-y-2">
                {NAVIGATION.main.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href}>
                      <a className="text-gray-400 hover:text-[#FF4444] transition-colors">
                        {item.label}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Resources */}
          <Reveal delay={240}>
            <div>
              <h4 className="font-bold mb-4 text-lg">
                {language === 'ar' ? 'الموارد' : 'Resources'}
              </h4>
              <ul className="space-y-2">
                {['Blog', 'Documentation', 'Support', 'Privacy Policy'].map(
                  (item, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-400 hover:text-[#FF4444] transition-colors">
                        {language === 'ar'
                          ? ['المدونة', 'التوثيق', 'الدعم', 'سياسة الخصوصية'][index]
                          : item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </Reveal>

          {/* Contact Info */}
          <Reveal delay={360}>
            <div>
              <h4 className="font-bold mb-4 text-lg">
                {language === 'ar' ? 'تواصل معنا' : 'Contact'}
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Mail size={18} className="text-[#FF4444]" />
                  <a href={`mailto:${CONTACT.email}`} className="text-gray-400 hover:text-[#FF4444] transition-colors">
                    {CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={18} className="text-[#FF4444]" />
                  <a href={`tel:${CONTACT.phone}`} className="text-gray-400 hover:text-[#FF4444] transition-colors">
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin size={18} className="text-[#FF4444]" />
                  <span className="text-gray-400">
                    {CONTACT.address}
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom Footer */}
      <Reveal delay={200}>
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                © {currentYear} {BRAND.name}.{' '}
                {language === 'ar'
                  ? 'جميع الحقوق محفوظة'
                  : 'All rights reserved'}
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-[#FF4444] transition-colors text-sm">
                  {language === 'ar' ? 'شروط الخدمة' : 'Terms of Service'}
                </a>
                <a href="#" className="text-gray-400 hover:text-[#FF4444] transition-colors text-sm">
                  {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
