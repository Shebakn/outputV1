// OutPut Brand Configuration
export const BRAND = {
  name: 'إوت بوت',
  fullName: 'إوت بوت للعلوم التقنية والحلول البرمجية',
  tagline: 'نحن نبني المستقبل الرقمي',
  description: 'فريق متخصص في تطوير الحلول البرمجية والعلوم التقنية',
  colors: {
    primary: '#0052CC',
    accent: '#FF4444',
    dark: '#1a1a1a',
    light: '#f8f9fa',
  },
};

export const NAVIGATION = {
  main: [
    { label: 'الرئيسية', href: '/', id: 'home' },
    { label: 'المشاريع', href: '/projects', id: 'projects' },
    { label: 'خدماتنا', href: '/services', id: 'services' },
    { label: 'من نحن', href: '/about', id: 'about' },
    { label: 'الانضمام', href: '/join-us', id: 'join' },
  ],
};

export const SOCIAL_LINKS = {
  twitter: 'https://twitter.com/output',
  github: 'https://github.com/output',
  linkedin: 'https://linkedin.com/company/output',
  instagram: 'https://instagram.com/output',
};

export const CONTACT = {
  email: 'info@output.tech',
  phone: '+966 XX XXX XXXX',
  address: 'المملكة العربية السعودية',
};

// User Roles for Admin Panel
export const USER_ROLES = {
  ADMIN: 'admin',
  MARKETING_MANAGER: 'marketing_manager',
  TEAM_MANAGER: 'team_manager',
  DESIGN_MANAGER: 'design_manager',
};

export const ROLE_PERMISSIONS = {
  admin: ['all'],
  marketing_manager: ['manage_news', 'manage_content'],
  team_manager: ['manage_team', 'manage_volunteers'],
  design_manager: ['manage_design', 'manage_content'],
};
