import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import ProjectCard from '@/components/ProjectCard';
import CTAButton from '@/components/CTAButton';
import { ArrowRight, ArrowLeft, Zap, Code, Lightbulb, Users } from 'lucide-react';
import AnimatedCounter from '@/components/AnimatedCounter';
import Reveal from '@/components/Reveal';

export default function Home() {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const projects = [
    {
      id: '1',
      title: language === 'ar' ? 'منصة التعليم الإلكترونية' : 'E-Learning Platform',
      description:
        language === 'ar'
          ? 'منصة تعليمية حديثة'
          : 'Modern e-learning platform',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: language === 'ar' ? 'تعليم' : 'Education',
      status: 'active' as const,
    },
    {
      id: '2',
      title: language === 'ar' ? 'تطبيق إدارة المشاريع' : 'Project Management App',
      description:
        language === 'ar'
          ? 'إدارة فعالة للمشاريع'
          : 'Efficient project management',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: language === 'ar' ? 'إنتاجية' : 'Productivity',
      status: 'active' as const,
    },
    {
      id: '3',
      title: language === 'ar' ? 'نظام التجارة الإلكترونية' : 'E-Commerce System',
      description:
        language === 'ar'
          ? 'حل متكامل للتجارة'
          : 'Complete commerce solution',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: language === 'ar' ? 'تجارة' : 'Commerce',
      status: 'completed' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800" />
          <div className="container mx-auto px-4 relative z-10">
            <Reveal>
              <div className="max-w-3xl mx-auto text-center text-white">
                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                  {language === 'ar' ? 'نحن نبني' : 'We Build'}
                  <span className="block text-blue-400">
                    {language === 'ar' ? 'المستقبل الرقمي' : 'The Digital Future'}
                  </span>
                </h1>

                <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                  {language === 'ar'
                    ? 'نحو حلول رقمية ذكية تدعم نمو أعمالك.'
                    : 'Smart digital solutions that empower your growth.'}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <CTAButton variant="primary" size="lg">
                    {t('common.joinNow', language)}
                  </CTAButton>
                  <CTAButton variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-slate-900">
                    {t('common.learnMore', language)}
                  </CTAButton>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { label: language === 'ar' ? 'مشروع مكتمل' : 'Projects', value: 50 },
                { label: language === 'ar' ? 'أعضاء الفريق' : 'Team', value: 25 },
                { label: language === 'ar' ? 'عملاء سعداء' : 'Clients', value: 100 },
                { label: language === 'ar' ? 'سنوات خبرة' : 'Experience', value: 5 },
              ].map((stat, index) => (
                <Reveal key={index} delay={index * 100}>
                  <div>
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      <AnimatedCounter value={stat.value} />+
                    </div>
                    <p className="text-slate-600">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <Reveal>
              <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">
                {language === 'ar' ? 'لماذا تختارنا' : 'Why Choose Us'}
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Code, title: language === 'ar' ? 'كود نظيف' : 'Clean Code', desc: language === 'ar' ? 'قابل للتوسع وآمن' : 'Scalable & secure' },
                { icon: Zap, title: language === 'ar' ? 'أداء عالي' : 'Performance', desc: language === 'ar' ? 'تجربة سريعة' : 'Fast experience' },
                { icon: Lightbulb, title: language === 'ar' ? 'ابتكار' : 'Innovation', desc: language === 'ar' ? 'حلول ذكية' : 'Smart ideas' },
                { icon: Users, title: language === 'ar' ? 'فريق محترف' : 'Expert Team', desc: language === 'ar' ? 'خبرة حقيقية' : 'Real expertise' },
              ].map((feature, index) => (
                <Reveal key={index} delay={index * 120}>
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition text-center">
                    <feature.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 text-sm">{feature.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <Reveal>
                <h2 className="text-4xl font-bold text-slate-900">
                  {t('home.currentProjects', language)}
                </h2>
              </Reveal>

              <Reveal delay={100}>
                <a
                  href="/projects"
                  className="flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
                >
                  {t('common.viewMore', language)}
                  <Arrow size={20} />
                </a>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Reveal key={project.id} delay={index * 120}>
                  <ProjectCard {...project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-slate-900">
          <div className="container mx-auto px-4 text-center">
            <Reveal>
              <h2 className="text-4xl font-bold text-white mb-6">
                {language === 'ar' ? 'جاهز للانطلاق؟' : 'Ready to Start?'}
              </h2>

              <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'تواصل معنا ودعنا نبني الحل المناسب لك'
                  : 'Contact us and let’s build the right solution for you'}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition">
                  {t('common.joinNow', language)}
                </button>
                <button className="px-8 py-4 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-slate-900 transition">
                  {t('common.contactUs', language)}
                </button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
