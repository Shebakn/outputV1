import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import TeamMemberCard from '@/components/TeamMemberCard';
import Reveal from '@/components/Reveal';
import { BRAND } from '@/config/constants';

export default function About() {
  const { language } = useLanguage();

  const teamMembers = [
    {
      id: '1',
      name: language === 'ar' ? 'محمد علي' : 'Mohammed Ali',
      role: language === 'ar' ? 'المدير التنفيذي' : 'CEO',
      bio: language === 'ar' ? 'قائد الفريق ومؤسس الشركة' : 'Team leader and company founder',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      email: 'mohammed@output.tech',
    },
    {
      id: '2',
      name: language === 'ar' ? 'فاطمة محمود' : 'Fatima Mahmoud',
      role: language === 'ar' ? 'مديرة التطوير' : 'Development Manager',
      bio: language === 'ar' ? 'متخصصة في الحلول البرمجية' : 'Specialized in software solutions',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      email: 'fatima@output.tech',
    },
    {
      id: '3',
      name: language === 'ar' ? 'أحمد حسن' : 'Ahmed Hassan',
      role: language === 'ar' ? 'مدير التصميم' : 'Design Manager',
      bio: language === 'ar' ? 'خبير تجربة المستخدم' : 'Digital experience expert',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      email: 'ahmed@output.tech',
    },
    {
      id: '4',
      name: language === 'ar' ? 'نور الدين' : 'Nour Aldeen',
      role: language === 'ar' ? 'مدير التسويق' : 'Marketing Manager',
      bio: language === 'ar' ? 'مختص في النمو الرقمي' : 'Digital growth specialist',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      email: 'nour@output.tech',
    },
    {
      id: '5',
      name: language === 'ar' ? 'سارة إبراهيم' : 'Sarah Ibrahim',
      role: language === 'ar' ? 'مهندسة برمجيات' : 'Software Engineer',
      bio: language === 'ar' ? 'خبرة 7 سنوات في الويب' : '7 years of web experience',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      email: 'sarah@output.tech',
    },
    {
      id: '6',
      name: language === 'ar' ? 'علي محمد' : 'Ali Mohammed',
      role: language === 'ar' ? 'مهندس بيانات' : 'Data Engineer',
      bio: language === 'ar' ? 'تحليل وإدارة البيانات' : 'Data analysis & management',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      email: 'ali@output.tech',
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
                {t('about.title', language)}
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                {t('about.description', language)}
              </p>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Reveal>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  {BRAND.fullName}
                </h2>
              </Reveal>

              <Reveal delay={120}>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  {language === 'ar'
                    ? 'نحن فريق تقني نعمل على بناء حلول رقمية حديثة تدعم التحول الرقمي.'
                    : 'We are a technical team building modern digital solutions that drive transformation.'}
                </p>
              </Reveal>

              <Reveal delay={240}>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {language === 'ar'
                    ? 'نركز على الجودة، الابتكار، وبناء شراكات طويلة الأمد.'
                    : 'We focus on quality, innovation, and long-term partnerships.'}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <Reveal>
              <h2 className="text-4xl font-bold text-center text-slate-900 mb-14">
                {t('about.ourValues', language)}
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: language === 'ar' ? 'الابتكار' : 'Innovation', desc: language === 'ar' ? 'حلول ذكية ومبتكرة' : 'Smart innovative solutions' },
                { title: language === 'ar' ? 'الجودة' : 'Quality', desc: language === 'ar' ? 'معايير عالية' : 'High standards' },
                { title: language === 'ar' ? 'التعاون' : 'Collaboration', desc: language === 'ar' ? 'قوة الفريق' : 'Team power' },
                { title: language === 'ar' ? 'الشفافية' : 'Transparency', desc: language === 'ar' ? 'وضوح وثقة' : 'Clarity & trust' },
              ].map((item, index) => (
                <Reveal key={index} delay={index * 120}>
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition text-center">
                    <h3 className="text-2xl font-bold text-blue-600 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <Reveal>
              <h2 className="text-4xl font-bold text-center text-slate-900 mb-14">
                {t('about.teamMembers', language)}
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {teamMembers.map((member, index) => (
                <Reveal key={member.id} delay={index * 100}>
                  <TeamMemberCard {...member} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
