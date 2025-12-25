import { useState } from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { BRAND, NAVIGATION } from '@/config/constants';

export default function Header() {
  const { language, setLanguage, direction } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(true);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0052CC] to-[#FF4444] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">OP</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-[#0052CC]">{BRAND.name}</h1>
                <p className="text-xs text-gray-600">{language === 'ar' ? 'تقنية وحلول' : 'Tech & Solutions'}</p>
              </div>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAVIGATION.main.map((item) => (
              <Link key={item.id} href={item.href}>
                <a className="text-gray-700 hover:text-[#0052CC] transition-colors font-medium">
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="hidden sm:flex"
            >
              {language === 'ar' ? 'EN' : 'AR'}
            </Button>

            {/* Admin Link */}
            {isAdmin ? <Link href="/admin">
              <a>
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  {t('nav.admin', language)}
                </Button>
              </a>
            </Link>: <div class="
    bg-[#0052CC] hover:bg-[#003d99] text-white
    
    
    
    
    px-4 py-2 text-lg
    font-semibold rounded-lg transition-all duration-300 flex items-center gap-2
    
  ">تسجيل الدخول</div>}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            <div className="flex flex-col gap-2 mt-4">
              {NAVIGATION.main.map((item) => (
                <Link key={item.id} href={item.href}>
                  <a
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
              <div className="px-4 py-2 border-t border-border mt-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setLanguage(language === 'ar' ? 'en' : 'ar');
                    setIsMenuOpen(false);
                  }}
                  className="w-full"
                >
                  {language === 'ar' ? 'English' : 'العربية'}
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
