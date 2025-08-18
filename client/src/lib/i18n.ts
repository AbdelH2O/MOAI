export type Language = 'en' | 'ar' | 'fr';

export interface Translations {
  [key: string]: {
    en: string;
    ar: string;
    fr: string;
  };
}

export const translations: Translations = {
  // Navigation
  'nav.home': {
    en: 'Home',
    ar: 'الرئيسية',
    fr: 'Accueil'
  },
  'nav.about': {
    en: 'About',
    ar: 'حول',
    fr: 'À propos'
  },
  'nav.competition': {
    en: 'Competition',
    ar: 'المسابقة',
    fr: 'Compétition'
  },
  'nav.news': {
    en: 'News',
    ar: 'الأخبار',
    fr: 'Actualités'
  },

  'nav.resources': {
    en: 'Resources',
    ar: 'المصادر',
    fr: 'Ressources'
  },
  'nav.contact': {
    en: 'Contact',
    ar: 'اتصل بنا',
    fr: 'Contact'
  },
  'nav.register': {
    en: 'Register Now',
    ar: 'سجل الآن',
    fr: 'S\'inscrire'
  },

  // Hero Section
  'hero.title': {
    en: 'Morocco AI Olympiad',
    ar: 'المغرب الأولمبياد في الذكاء الاصطناعي',
    fr: 'Olympiade Marocaine en Intelligence Artificielle'
  },
  'hero.subtitle': {
    en: 'Morocco\'s official competition for pre-university students in Artificial Intelligence. Promoting AI literacy, innovation, and critical thinking across the Kingdom.',
    ar: 'المسابقة الرسمية للمغرب لطلاب ما قبل الجامعة في الذكاء الاصطناعي. تعزيز محو الأمية في مجال الذكاء الاصطناعي والابتكار والتفكير النقدي في جميع أنحاء المملكة.',
    fr: 'Compétition officielle du Maroc pour les étudiants pré-universitaires en Intelligence Artificielle. Promouvoir la littératie en IA, l\'innovation et la pensée critique à travers le Royaume.'
  },
  'hero.register_btn': {
    en: 'Register for Competition',
    ar: 'التسجيل في المسابقة',
    fr: 'S\'inscrire à la compétition'
  },
  'hero.learn_more': {
    en: 'Learn More',
    ar: 'اعرف المزيد',
    fr: 'En savoir plus'
  },

  // About Section
  'about.title': {
    en: 'About MOAI',
    ar: 'حول MOAI',
    fr: 'À propos de MOAI'
  },
  'about.mission_title': {
    en: 'Our Mission',
    ar: 'مهمتنا',
    fr: 'Notre Mission'
  },
  'about.mission_content': {
    en: 'MOAI (Morocco Olympiad in Artificial Intelligence) is Morocco\'s official competition for pre-university students in Artificial Intelligence. We aim to select and train talented students in AI, fostering innovation and excellence in artificial intelligence throughout the Kingdom.',
    ar: 'MOAI (المغرب الأولمبياد في الذكاء الاصطناعي) هي المسابقة الرسمية للمغرب لطلاب ما قبل الجامعة في الذكاء الاصطناعي. نهدف إلى اختيار وتدريب الطلاب الموهوبين في الذكاء الاصطناعي، وتعزيز الابتكار والتميز في الذكاء الاصطناعي في جميع أنحاء المملكة.',
    fr: 'MOAI (Morocco Olympiad in Artificial Intelligence) est la compétition officielle du Maroc pour les étudiants pré-universitaires en Intelligence Artificielle. Nous visons à sélectionner et former des étudiants talentueux en IA, favorisant l\'innovation et l\'excellence en intelligence artificielle dans tout le Royaume.'
  },
  'about.established': {
    en: 'Established in 2026, MOAI is the first national Olympiad in Morocco focused entirely on AI. Our goal is to promote AI literacy, responsible innovation, and critical thinking through a national competition that is both challenging and accessible to motivated students across the Kingdom.',
    ar: 'تأسست في عام 2026، MOAI هي أول أولمبياد وطني في المغرب يركز بالكامل على الذكاء الاصطناعي. هدفنا هو تعزيز محو الأمية في مجال الذكاء الاصطناعي والابتكار المسؤول والتفكير النقدي من خلال مسابقة وطنية تحدي ومتاحة للطلاب المتحفزين في جميع أنحاء المملكة.',
    fr: 'Établie en 2026, MOAI est la première Olympiade nationale au Maroc entièrement axée sur l\'IA. Notre objectif est de promouvoir la littératie en IA, l\'innovation responsable et la pensée critique à travers une compétition nationale à la fois stimulante et accessible aux étudiants motivés à travers le Royaume.'
  },
  'about.official_title': {
    en: 'Officially Recognized',
    ar: 'معترف بها رسمياً',
    fr: 'Officiellement Reconnue'
  },
  'about.official_content': {
    en: 'MOAI is registered under the Ministry of National Education and hosted at leading Moroccan universities. The competition follows international standards and best practices in AI education.',
    ar: 'MOAI مسجلة تحت وزارة التربية الوطنية ومستضافة في الجامعات المغربية الرائدة. المسابقة تتبع المعايير الدولية وأفضل الممارسات في تعليم الذكاء الاصطناعي.',
    fr: 'MOAI est enregistrée sous le Ministère de l\'Éducation Nationale et hébergée dans les principales universités marocaines. La compétition suit les normes internationales et les meilleures pratiques en éducation IA.'
  },

  // Footer
  'footer.description': {
    en: 'Empowering Morocco\'s next generation of AI innovators through national competition and international representation.',
    ar: 'تمكين الجيل القادم من مبتكري الذكاء الاصطناعي في المغرب من خلال المنافسة الوطنية والتمثيل الدولي.',
    fr: 'Autonomiser la prochaine génération d\'innovateurs en IA du Maroc grâce à la compétition nationale et la représentation internationale.'
  },
  'footer.quick_links': {
    en: 'Quick Links',
    ar: 'روابط سريعة',
    fr: 'Liens rapides'
  },
  'footer.contact': {
    en: 'Contact',
    ar: 'اتصل بنا',
    fr: 'Contact'
  },
  'footer.follow_us': {
    en: 'Follow Us',
    ar: 'تابعنا',
    fr: 'Suivez-nous'
  },
  'footer.languages': {
    en: 'Languages',
    ar: 'اللغات',
    fr: 'Langues'
  },
};

export function t(key: string, language: Language): string {
  return translations[key]?.[language] || key;
}
