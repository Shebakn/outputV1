import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import { Mail, Phone, MapPin } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function JoinUs() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section - Dark */}
        <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="container mx-auto px-4 text-center">
            <Reveal>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {t('joinUs.title', language)}
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                {t('joinUs.description', language)}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Contact Info / Join Links */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Reveal>
                <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">
                    {language === 'ar' ? 'انضم إلينا' : 'Join Us'}
                  </h2>
                  <p className="text-slate-600 mb-6">
                    {language === 'ar'
                      ? 'يمكنك التواصل معنا عبر البريد الإلكتروني أو الواتساب للانضمام لفريقنا.'
                      : 'You can reach us via email or WhatsApp to join our team.'}
                  </p>

                  <div className="space-y-4">
                    {/* Email */}
                    <a
                      href="mailto:info@output.tech"
                      className="flex items-center gap-3 text-blue-600 font-semibold hover:underline"
                    >
                      <Mail className="text-red-500" size={24} />
                      info@output.tech
                    </a>

                    {/* WhatsApp */}
                    <a
                      href="https://wa.me/966XXXXXXXXX"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-green-600 font-semibold hover:underline"
                    >
                      <Phone className="text-green-500" size={24} />
                      {language === 'ar' ? 'واتساب' : 'WhatsApp'}
                    </a>

                    {/* Location */}
                    <div className="flex items-center gap-3">
                      <MapPin className="text-blue-500" size={24} />
                      <span className="text-slate-600">
                        {language === 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia'}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">
                    {language === 'ar' ? 'لماذا تنضم إلينا؟' : 'Why Join Us?'}
                  </h2>
                  <ul className="list-none space-y-3 text-slate-600">
                    <li>✓ {language === 'ar' ? 'فريق متميز وداعم' : 'Excellent and supportive team'}</li>
                    <li>✓ {language === 'ar' ? 'فرص تعلم مستمرة' : 'Continuous learning opportunities'}</li>
                    <li>✓ {language === 'ar' ? 'مشاريع مثيرة' : 'Exciting projects'}</li>
                    <li>✓ {language === 'ar' ? 'بيئة عمل مرنة' : 'Flexible work environment'}</li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
