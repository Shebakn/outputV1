import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Header from '@/layouts/Header';
import Footer from '@/layouts/Footer';
import ProjectCard from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/Reveal';

export default function Projects() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: language === 'ar' ? 'الكل' : 'All' },
    { id: 'education', label: language === 'ar' ? 'تعليم' : 'Education' },
    { id: 'productivity', label: language === 'ar' ? 'إنتاجية' : 'Productivity' },
    { id: 'commerce', label: language === 'ar' ? 'تجارة' : 'Commerce' },
    { id: 'healthcare', label: language === 'ar' ? 'صحة' : 'Healthcare' },
  ];

  const allProjects = [
    {
      id: '1',
      title: language === 'ar' ? 'منصة التعليم الإلكترونية' : 'E-Learning Platform',
      description: language === 'ar' ? 'منصة شاملة للتعليم الإلكتروني مع تقنيات حديثة' : 'Comprehensive e-learning platform',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: 'education',
      status: 'active' as const,
    },
    {
      id: '2',
      title: language === 'ar' ? 'تطبيق إدارة المشاريع' : 'Project Management App',
      description: language === 'ar' ? 'تطبيق متقدم لإدارة المشاريع والفريق' : 'Advanced project management app',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: 'productivity',
      status: 'active' as const,
    },
    {
      id: '3',
      title: language === 'ar' ? 'نظام التجارة الإلكترونية' : 'E-Commerce System',
      description: language === 'ar' ? 'نظام متكامل للتجارة الإلكترونية' : 'Integrated e-commerce system',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: 'commerce',
      status: 'completed' as const,
    },
    {
      id: '4',
      title: language === 'ar' ? 'تطبيق الصحة الذكية' : 'Smart Health App',
      description: language === 'ar' ? 'تطبيق لتتبع الصحة واللياقة البدنية' : 'Health and fitness tracking app',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: 'healthcare',
      status: 'active' as const,
    },
    {
      id: '5',
      title: language === 'ar' ? 'منصة التعاون الفريقي' : 'Team Collaboration Platform',
      description: language === 'ar' ? 'منصة متقدمة للتعاون بين الفرق' : 'Advanced team collaboration platform',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: 'productivity',
      status: 'planning' as const,
    },
    {
      id: '6',
      title: language === 'ar' ? 'نظام إدارة المستشفيات' : 'Hospital Management System',
      description: language === 'ar' ? 'نظام متكامل لإدارة المستشفيات' : 'Integrated hospital management system',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      category: 'healthcare',
      status: 'completed' as const,
    },
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? allProjects 
    : allProjects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section - Dark */}
        <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="container mx-auto px-4 text-center">
            <Reveal>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {t('projects.title', language)}
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                {t('projects.description', language)}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  variant={selectedCategory === cat.id ? 'default' : 'outline'}
                  className={selectedCategory === cat.id ? 'bg-[#0052CC] hover:bg-[#003d99] text-white' : ''}
                >
                  {cat.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <Reveal key={project.id} delay={index * 100}>
                    <ProjectCard {...project} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">
                  {language === 'ar' ? 'لا توجد مشاريع في هذه الفئة' : 'No projects in this category'}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
