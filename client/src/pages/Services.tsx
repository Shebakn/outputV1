import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import ServiceCard from '@/components/ServiceCard';
import { Code, Smartphone, Cloud, Shield, BarChart3, Database, Zap, Cpu } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/Reveal';

export default function Services() {
  const { language } = useLanguage();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      icon: Code,
      title: language === 'ar' ? 'تطوير الويب' : 'Web Development',
      description:
        language === 'ar'
          ? 'تطوير مواقع حديثة عالية الأداء'
          : 'High-performance modern websites',
      features: [
        language === 'ar' ? 'تصميم متجاوب' : 'Responsive Design',
        language === 'ar' ? 'أداء عالي' : 'High Performance',
        language === 'ar' ? 'أمان متقدم' : 'Advanced Security',
        language === 'ar' ? 'تحسين SEO' : 'SEO Optimization',
      ],
    },
    {
      icon: Smartphone,
      title: language === 'ar' ? 'تطوير التطبيقات' : 'App Development',
      description:
        language === 'ar'
          ? 'تطبيقات احترافية للهواتف'
          : 'Professional mobile applications',
      features: [
        'iOS & Android',
        language === 'ar' ? 'واجهات سهلة' : 'Clean UI',
        language === 'ar' ? 'دعم مستمر' : 'Ongoing Support',
        language === 'ar' ? 'أداء مستقر' : 'Stable Performance',
      ],
    },
    {
      icon: Cloud,
      title: language === 'ar' ? 'الخدمات السحابية' : 'Cloud Services',
      description:
        language === 'ar'
          ? 'بنية سحابية آمنة وقابلة للتوسع'
          : 'Secure & scalable cloud infrastructure',
      features: [
        language === 'ar' ? 'استضافة آمنة' : 'Secure Hosting',
        language === 'ar' ? 'نسخ احتياطية' : 'Backups',
        language === 'ar' ? 'قابلية التوسع' : 'Scalability',
        '24/7 Support',
      ],
    },
    {
      icon: Database,
      title:
        language === 'ar' ? 'إدارة قواعد البيانات' : 'Database Management',
      description:
        language === 'ar'
          ? 'تصميم وإدارة قواعد البيانات'
          : 'Design & manage databases',
      features: [
        language === 'ar' ? 'تحسين الأداء' : 'Performance Tuning',
        language === 'ar' ? 'حماية البيانات' : 'Data Security',
        language === 'ar' ? 'نسخ احتياطية' : 'Backups',
        language === 'ar' ? 'تحليل البيانات' : 'Data Analysis',
      ],
    },
    {
      icon: Shield,
      title:
        language === 'ar' ? 'الأمن السيبراني' : 'Cybersecurity',
      description:
        language === 'ar'
          ? 'حماية شاملة من التهديدات'
          : 'Advanced threat protection',
      features: [
        language === 'ar' ? 'تشفير البيانات' : 'Encryption',
        language === 'ar' ? 'مراقبة مستمرة' : 'Monitoring',
        language === 'ar' ? 'منع الهجمات' : 'Attack Prevention',
        language === 'ar' ? 'امتثال أمني' : 'Compliance',
      ],
    },
    {
      icon: BarChart3,
      title:
        language === 'ar' ? 'تحليل البيانات' : 'Data Analytics',
      description:
        language === 'ar'
          ? 'تحويل البيانات إلى قرارات'
          : 'Turn data into decisions',
      features: [
        language === 'ar' ? 'لوحات تحكم' : 'Dashboards',
        language === 'ar' ? 'تقارير ذكية' : 'Smart Reports',
        language === 'ar' ? 'تحليل متقدم' : 'Advanced Analysis',
        language === 'ar' ? 'تصور البيانات' : 'Visualization',
      ],
    },
    {
      icon: Zap,
      title:
        language === 'ar' ? 'تحسين الأداء' : 'Performance Optimization',
      description:
        language === 'ar'
          ? 'تسريع وتحسين الأنظمة'
          : 'Speed & performance improvements',
      features: [
        language === 'ar' ? 'تحليل الأداء' : 'Performance Audit',
        language === 'ar' ? 'تحسين الكود' : 'Code Optimization',
        language === 'ar' ? 'تقليل التحميل' : 'Faster Load',
        language === 'ar' ? 'تحسين UX' : 'Better UX',
      ],
    },
    {
      icon: Cpu,
      title:
        language === 'ar' ? 'الذكاء الاصطناعي' : 'Artificial Intelligence',
      description:
        language === 'ar'
          ? 'حلول ذكية مدعومة بالذكاء الاصطناعي'
          : 'AI-powered smart solutions',
      features: [
        'Machine Learning',
        'NLP',
        'Computer Vision',
        language === 'ar' ? 'تحليلات ذكية' : 'Smart Insights',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="container mx-auto px-4 text-center">
            <Reveal>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {t('services.title', language)}
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                {t('services.description', language)}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <Reveal key={index} delay={index * 120}>
                  <ServiceCard {...service} onRequest={() => setSelectedService(service.title)} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Request Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900">
              {language === 'ar' ? 'طلب خدمة' : 'Request Service'}
            </DialogTitle>
          </DialogHeader>
          <form className="space-y-4">
            <input
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder={t('joinUs.name', language)}
            />
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder={t('joinUs.email', language)}
            />
            <textarea
              className="w-full h-32 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder={language === 'ar' ? 'اكتب تفاصيل طلبك' : 'Write your request details'}
            />
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              {t('common.submit', language)}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
