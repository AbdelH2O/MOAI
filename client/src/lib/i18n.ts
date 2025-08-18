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
  'nav.sponsors': {
    en: 'Partners',
    ar: 'الشركاء',
    fr: 'Partenaires'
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
    en: 'MOAI (Morocco Olympiad in Artificial Intelligence) is Morocco\'s official competition for pre-university students in Artificial Intelligence. We are recognized to select and train the national team representing Morocco in the International Olympiad in Artificial Intelligence (IOAI).',
    ar: 'MOAI (المغرب الأولمبياد في الذكاء الاصطناعي) هي المسابقة الرسمية للمغرب لطلاب ما قبل الجامعة في الذكاء الاصطناعي. نحن معترف بنا لاختيار وتدريب الفريق الوطني الذي يمثل المغرب في الأولمبياد الدولي للذكاء الاصطناعي (IOAI).',
    fr: 'MOAI (Morocco Olympiad in Artificial Intelligence) est la compétition officielle du Maroc pour les étudiants pré-universitaires en Intelligence Artificielle. Nous sommes reconnus pour sélectionner et former l\'équipe nationale représentant le Maroc à l\'Olympiade Internationale en Intelligence Artificielle (IOAI).'
  },
  'about.established': {
    en: 'Established in 2025, MOAI is the first national Olympiad in Morocco focused entirely on AI. Our goal is to promote AI literacy, responsible innovation, and critical thinking through a national competition that is both challenging and accessible to motivated students across the Kingdom.',
    ar: 'تأسست في عام 2025، MOAI هي أول أولمبياد وطني في المغرب يركز بالكامل على الذكاء الاصطناعي. هدفنا هو تعزيز محو الأمية في مجال الذكاء الاصطناعي والابتكار المسؤول والتفكير النقدي من خلال مسابقة وطنية تحدي ومتاحة للطلاب المتحفزين في جميع أنحاء المملكة.',
    fr: 'Établie en 2025, MOAI est la première Olympiade nationale au Maroc entièrement axée sur l\'IA. Notre objectif est de promouvoir la littératie en IA, l\'innovation responsable et la pensée critique à travers une compétition nationale à la fois stimulante et accessible aux étudiants motivés à travers le Royaume.'
  },
  'about.accredited_title': {
    en: 'IOAI Accredited',
    ar: 'معتمد من IOAI',
    fr: 'Accrédité IOAI'
  },
  'about.accredited_content': {
    en: 'MOAI has been officially accredited by IOAI as Morocco\'s representative. The Olympiad is registered under the Ministry of National Education and hosted at leading Moroccan universities.',
    ar: 'تم اعتماد MOAI رسمياً من قبل IOAI كممثل للمغرب. الأولمبياد مسجل تحت وزارة التربية الوطنية ومستضاف في الجامعات المغربية الرائدة.',
    fr: 'MOAI a été officiellement accrédité par IOAI comme représentant du Maroc. L\'Olympiade est enregistrée sous le Ministère de l\'Éducation Nationale et hébergée dans les principales universités marocaines.'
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
