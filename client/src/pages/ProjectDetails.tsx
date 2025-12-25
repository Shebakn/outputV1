import { useParams, Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import TeamMemberCard from '@/components/TeamMemberCard';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  // Sample project data
  const project = {
    id,
    title: language === 'ar' ? 'منصة التعليم الإلكترونية' : 'E-Learning Platform',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
    category: language === 'ar' ? 'تعليم' : 'Education',
    status: 'active',
    description: language === 'ar' 
      ? 'منصة شاملة للتعليم الإلكتروني توفر تجربة تعليمية متقدمة'
      : 'A comprehensive e-learning platform providing an advanced educational experience',
    overview: language === 'ar'
      ? 'هذا المشروع يهدف إلى توفير منصة تعليمية حديثة تجمع بين أفضل الممارسات التعليمية والتقنيات المتقدمة.'
      : 'This project aims to provide a modern educational platform that combines best teaching practices with advanced technologies.',
    vision: language === 'ar'
      ? 'رؤيتنا هي جعل التعليم متاحاً للجميع بطريقة سهلة وفعالة'
      : 'Our vision is to make education accessible to everyone in an easy and effective way',
    mission: language === 'ar'
      ? 'مهمتنا هي تطوير منصة تعليمية تلبي احتياجات المتعلمين والمعلمين'
      : 'Our mission is to develop an educational platform that meets the needs of learners and teachers',
    goals: [
      language === 'ar' ? 'توفير محتوى تعليمي عالي الجودة' : 'Provide high-quality educational content',
      language === 'ar' ? 'تحسين تجربة المستخدم' : 'Improve user experience',
      language === 'ar' ? 'دعم التعليم التفاعلي' : 'Support interactive learning',
      language === 'ar' ? 'توفير أدوات تقييم متقدمة' : 'Provide advanced assessment tools',
    ],
    targetAudience: [
      language === 'ar' ? 'الطلاب من جميع الأعمار' : 'Students of all ages',
      language === 'ar' ? 'المعلمون والمدربون' : 'Teachers and trainers',
      language === 'ar' ? 'المؤسسات التعليمية' : 'Educational institutions',
      language === 'ar' ? 'الشركات والمنظمات' : 'Companies and organizations',
    ],
    team: [
      {
        id: '1',
        name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed',
        role: language === 'ar' ? 'مدير المشروع' : 'Project Manager',
        bio: language === 'ar' ? 'خبرة 5 سنوات في إدارة المشاريع' : '5 years experience in project management',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        email: 'ahmed@output.tech',
      },
      {
        id: '2',
        name: language === 'ar' ? 'فاطمة علي' : 'Fatima Ali',
        role: language === 'ar' ? 'مهندسة البرمجيات' : 'Software Engineer',
        bio: language === 'ar' ? 'متخصصة في تطوير الويب' : 'Specialized in web development',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        email: 'fatima@output.tech',
      },
      {
        id: '3',
        name: language === 'ar' ? 'محمود حسن' : 'Mahmoud Hassan',
        role: language === 'ar' ? 'مصمم واجهات المستخدم' : 'UI/UX Designer',
        bio: language === 'ar' ? 'خبير في تصميم التجارب' : 'Expert in experience design',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        email: 'mahmoud@output.tech',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Back Button */}
        <div className="container mx-auto px-4 py-6">
          <Link href="/projects">
            <a className="flex items-center gap-2 text-[#0052CC] font-semibold hover:gap-3 transition-all">
              <Arrow size={20} />
              {language === 'ar' ? 'العودة للمشاريع' : 'Back to Projects'}
            </a>
          </Link>
        </div>

        {/* Hero Section */}
        <section className="mb-12">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-96 object-cover"
          />
        </section>

        {/* Project Info */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-4 py-2 bg-[#0052CC] text-white rounded-full text-sm font-semibold">
                {project.category}
              </span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                {project.status}
              </span>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{project.title}</h1>
            <p className="text-xl text-gray-600 max-w-3xl">{project.description}</p>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6">{language === 'ar' ? 'نظرة عامة' : 'Overview'}</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">{project.overview}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-[#0052CC] mb-4">{t('about.ourVision', language)}</h3>
                <p className="text-gray-700 leading-relaxed">{project.vision}</p>
              </div>
              <div className="bg-red-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-[#FF4444] mb-4">{t('about.ourMission', language)}</h3>
                <p className="text-gray-700 leading-relaxed">{project.mission}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Goals Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">{language === 'ar' ? 'الأهداف' : 'Goals'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.goals.map((goal, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#0052CC] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 text-lg">{goal}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">{language === 'ar' ? 'الفئات المستهدفة' : 'Target Audience'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {project.targetAudience.map((audience, index) => (
                <div key={index} className="bg-gradient-to-br from-[#0052CC] to-[#003d99] text-white p-6 rounded-lg text-center">
                  <p className="text-lg font-semibold">{audience}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12">{language === 'ar' ? 'فريق العمل' : 'Team'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {project.team.map((member) => (
                <TeamMemberCard key={member.id} {...member} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              {language === 'ar' ? 'هل تريد معرفة المزيد؟' : 'Want to Learn More?'}
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {language === 'ar'
                ? 'تواصل معنا للحصول على معلومات أكثر تفصيلاً'
                : 'Contact us for more detailed information'}
            </p>
            <Button className="bg-[#0052CC] hover:bg-[#003d99] text-white px-8 py-3 text-lg">
              {t('common.contactUs', language)}
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
