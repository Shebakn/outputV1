import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function NotFound() {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center">
        <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white w-full">
          <div className="container mx-auto px-4 text-center">
            <Reveal>
              <h1 className="text-9xl font-bold text-blue-500 mb-4">404</h1>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                {language === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
              </h2>
            </Reveal>

            <Reveal delay={240}>
              <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'عذراً، الصفحة التي تبحث عنها غير موجودة. قد تكون قد حُذفت أو نُقلت.'
                  : 'Sorry, the page you are looking for does not exist. It may have been deleted or moved.'}
              </p>
            </Reveal>

            <Reveal delay={360}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <a>
                    <Button className="bg-[#0052CC] hover:bg-[#003d99] text-white px-8 py-3 text-lg flex items-center gap-2 justify-center">
                      {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
                      <Arrow size={20} />
                    </Button>
                  </a>
                </Link>
                <Link href="/projects">
                  <a>
                    <Button variant="outline" className="border-[#0052CC] text-[#0052CC] px-8 py-3 text-lg">
                      {language === 'ar' ? 'عرض المشاريع' : 'View Projects'}
                    </Button>
                  </a>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
