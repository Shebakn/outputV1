export const translations = {
  ar: {
    nav: {
      home: 'الرئيسية',
      projects: 'المشاريع',
      services: 'خدماتنا',
      about: 'من نحن',
      joinUs: 'الانضمام',
      admin: 'لوحة الإدارة',
    },
    common: {
      readMore: 'اقرأ المزيد',
      learnMore: 'تعرف على المزيد',
      joinNow: 'انضم الآن',
      contactUs: 'تواصل معنا',
      submit: 'إرسال',
      cancel: 'إلغاء',
      save: 'حفظ',
      delete: 'حذف',
      edit: 'تعديل',
      loading: 'جاري التحميل...',
      error: 'حدث خطأ',
      success: 'تم بنجاح',
    },
    home: {
      title: 'إوت بوت للعلوم التقنية والحلول البرمجية',
      subtitle: 'نحن نبني المستقبل الرقمي',
      description: 'فريق متخصص في تطوير الحلول البرمجية والعلوم التقنية',
      latestNews: 'أحدث الأخبار',
      currentProjects: 'المشاريع الجارية',
      joinOurTeam: 'انضم إلى فريقنا',
    },
    projects: {
      title: 'المشاريع',
      description: 'استكشف مشاريعنا المبتكرة والحلول التقنية',
      viewDetails: 'عرض التفاصيل',
    },
    services: {
      title: 'خدماتنا',
      description: 'نقدم مجموعة شاملة من الخدمات التقنية',
      requestService: 'طلب الخدمة',
    },
    about: {
      title: 'من نحن',
      description: 'تعرف على فريق إوت بوت وقيمنا',
      ourMission: 'مهمتنا',
      ourVision: 'رؤيتنا',
      ourValues: 'قيمنا',
      teamMembers: 'أعضاء الفريق',
    },
    joinUs: {
      title: 'الانضمام والتطوع',
      description: 'كن جزءاً من فريقنا المتميز',
      volunteerForm: 'نموذج التطوع',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      skills: 'المهارات',
      message: 'الرسالة',
      duration: 'المدة المتوقعة',
      uploadFiles: 'رفع الملفات',
    },
    admin: {
      title: 'لوحة الإدارة',
      dashboard: 'لوحة التحكم',
      manageNews: 'إدارة الأخبار',
      manageTeam: 'إدارة الفريق',
      manageVolunteers: 'إدارة المتطوعين',
      manageProjects: 'إدارة المشاريع',
      manageServices: 'إدارة الخدمات',
      settings: 'الإعدادات',
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      services: 'Services',
      about: 'About Us',
      joinUs: 'Join Us',
      admin: 'Admin',
    },
    common: {
      readMore: 'Read More',
      learnMore: 'Learn More',
      joinNow: 'Join Now',
      contactUs: 'Contact Us',
      submit: 'Submit',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success',
    },
    home: {
      title: 'OutPut - Science & Technology Solutions',
      subtitle: 'Building the Digital Future',
      description: 'A specialized team in software development and technical sciences',
      latestNews: 'Latest News',
      currentProjects: 'Current Projects',
      joinOurTeam: 'Join Our Team',
    },
    projects: {
      title: 'Projects',
      description: 'Explore our innovative projects and technical solutions',
      viewDetails: 'View Details',
    },
    services: {
      title: 'Services',
      description: 'We provide a comprehensive range of technical services',
      requestService: 'Request Service',
    },
    about: {
      title: 'About Us',
      description: 'Learn about OutPut team and our values',
      ourMission: 'Our Mission',
      ourVision: 'Our Vision',
      ourValues: 'Our Values',
      teamMembers: 'Team Members',
    },
    joinUs: {
      title: 'Join and Volunteer',
      description: 'Be part of our distinguished team',
      volunteerForm: 'Volunteer Form',
      name: 'Name',
      email: 'Email',
      skills: 'Skills',
      message: 'Message',
      duration: 'Expected Duration',
      uploadFiles: 'Upload Files',
    },
    admin: {
      title: 'Admin Panel',
      dashboard: 'Dashboard',
      manageNews: 'Manage News',
      manageTeam: 'Manage Team',
      manageVolunteers: 'Manage Volunteers',
      manageProjects: 'Manage Projects',
      manageServices: 'Manage Services',
      settings: 'Settings',
    },
  },
};

export function t(key: string, lang: 'ar' | 'en'): string {
  const keys = key.split('.');
  let value: any = translations[lang];

  for (const k of keys) {
    value = value?.[k];
  }

  return value || key;
}
