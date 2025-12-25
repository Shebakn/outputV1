import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function Admin() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Sample data
  const [news, setNews] = useState([
    { id: 1, title: language === 'ar' ? 'إطلاق مشروع جديد' : 'New Project Launch', date: '2024-01-15', author: 'محمد علي' },
  ]);

  const [team, setTeam] = useState([
    { id: 1, name: language === 'ar' ? 'محمد علي' : 'Mohammed Ali', role: language === 'ar' ? 'المدير التنفيذي' : 'CEO', email: 'mohammed@output.tech' },
  ]);

  const [volunteers, setVolunteers] = useState([
    { id: 1, name: language === 'ar' ? 'أحمد محمود' : 'Ahmed Mahmoud', email: 'ahmed@example.com', skills: language === 'ar' ? 'تطوير الويب' : 'Web Development', status: 'pending' },
  ]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="container mx-auto px-4 text-center">
            <Reveal>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                {t('admin.title', language)}
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                {language === 'ar' ? 'إدارة محتوى الموقع والفريق' : 'Manage website content and team'}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Admin Content */}
        <div className="container mx-auto px-4 py-12">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-white rounded-lg shadow-sm">
              <TabsTrigger value="dashboard">{t('admin.dashboard', language)}</TabsTrigger>
              <TabsTrigger value="news">{t('admin.manageNews', language)}</TabsTrigger>
              <TabsTrigger value="team">{t('admin.manageTeam', language)}</TabsTrigger>
              <TabsTrigger value="volunteers">{t('admin.manageVolunteers', language)}</TabsTrigger>
            </TabsList>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[ 
                  { label: language === 'ar' ? 'إجمالي المشاريع' : 'Total Projects', value: '50' },
                  { label: language === 'ar' ? 'أعضاء الفريق' : 'Team Members', value: '25' },
                  { label: language === 'ar' ? 'المتطوعون' : 'Volunteers', value: '15' },
                  { label: language === 'ar' ? 'العملاء' : 'Clients', value: '100' },
                ].map((stat, index) => (
                  <Reveal key={index} delay={index * 120}>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <p className="text-slate-600 text-sm mb-2">{stat.label}</p>
                      <p className="text-4xl font-bold text-[#0052CC]">{stat.value}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={240}>
                <div className="bg-white p-8 rounded-xl shadow-md">
                  <h3 className="text-2xl font-bold mb-6">{language === 'ar' ? 'إحصائيات سريعة' : 'Quick Stats'}</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b">
                      <span>{language === 'ar' ? 'زيارات هذا الشهر' : 'Visits This Month'}</span>
                      <span className="text-2xl font-bold text-[#0052CC]">1,234</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b">
                      <span>{language === 'ar' ? 'طلبات جديدة' : 'New Requests'}</span>
                      <span className="text-2xl font-bold text-[#FF4444]">8</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{language === 'ar' ? 'معدل الرضا' : 'Satisfaction Rate'}</span>
                      <span className="text-2xl font-bold text-green-600">98%</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </TabsContent>

            {/* News Tab */}
            <TabsContent value="news" className="space-y-6">
              <Reveal>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">{t('admin.manageNews', language)}</h3>
                  <Button className="bg-[#0052CC] hover:bg-[#003d99] text-white">
                    <Plus size={20} className="mr-2" />
                    {language === 'ar' ? 'إضافة خبر' : 'Add News'}
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'العنوان' : 'Title'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'التاريخ' : 'Date'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الكاتب' : 'Author'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {news.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-slate-50">
                          <td className="px-6 py-3">{item.title}</td>
                          <td className="px-6 py-3">{item.date}</td>
                          <td className="px-6 py-3">{item.author}</td>
                          <td className="px-6 py-3 flex gap-2">
                            <button className="p-2 hover:bg-blue-100 rounded">
                              <Eye size={18} className="text-[#0052CC]" />
                            </button>
                            <button className="p-2 hover:bg-blue-100 rounded">
                              <Edit2 size={18} className="text-[#0052CC]" />
                            </button>
                            <button className="p-2 hover:bg-red-100 rounded">
                              <Trash2 size={18} className="text-[#FF4444]" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </TabsContent>

            {/* Team Tab */}
            <TabsContent value="team" className="space-y-6">
              <Reveal>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">{t('admin.manageTeam', language)}</h3>
                  <Button className="bg-[#0052CC] hover:bg-[#003d99] text-white">
                    <Plus size={20} className="mr-2" />
                    {language === 'ar' ? 'إضافة عضو' : 'Add Member'}
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الاسم' : 'Name'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الدور' : 'Role'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'البريد' : 'Email'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {team.map((member) => (
                        <tr key={member.id} className="border-b hover:bg-slate-50">
                          <td className="px-6 py-3">{member.name}</td>
                          <td className="px-6 py-3">{member.role}</td>
                          <td className="px-6 py-3">{member.email}</td>
                          <td className="px-6 py-3 flex gap-2">
                            <button className="p-2 hover:bg-blue-100 rounded">
                              <Edit2 size={18} className="text-[#0052CC]" />
                            </button>
                            <button className="p-2 hover:bg-red-100 rounded">
                              <Trash2 size={18} className="text-[#FF4444]" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </TabsContent>

            {/* Volunteers Tab */}
            <TabsContent value="volunteers" className="space-y-6">
              <Reveal>
                <h3 className="text-2xl font-bold mb-6">{t('admin.manageVolunteers', language)}</h3>
              </Reveal>

              <Reveal delay={120}>
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الاسم' : 'Name'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'البريد' : 'Email'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'المهارات' : 'Skills'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الحالة' : 'Status'}</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">{language === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {volunteers.map((volunteer) => (
                        <tr key={volunteer.id} className="border-b hover:bg-slate-50">
                          <td className="px-6 py-3">{volunteer.name}</td>
                          <td className="px-6 py-3">{volunteer.email}</td>
                          <td className="px-6 py-3">{volunteer.skills}</td>
                          <td className="px-6 py-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              volunteer.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {volunteer.status === 'pending' ? (language === 'ar' ? 'قيد الانتظار' : 'Pending') : (language === 'ar' ? 'موافق' : 'Approved')}
                            </span>
                          </td>
                          <td className="px-6 py-3 flex gap-2">
                            <button className="p-2 hover:bg-green-100 rounded">
                              <Eye size={18} className="text-green-600" />
                            </button>
                            <button className="p-2 hover:bg-red-100 rounded">
                              <Trash2 size={18} className="text-[#FF4444]" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
