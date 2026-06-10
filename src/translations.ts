export type Language = 'ar' | 'en' | 'fr';

export const translations = {
  ar: {
    // Navigation
    home: 'الرئيسية',
    games: 'الألعاب التعليمية',
    diagnostic: 'التشخيص',
    gps: 'ابحث عن أخصائي',
    forum: 'المنتدى',

    // Home page
    welcome: 'مرحباً بك في منصة تعليم الرياضيات',
    subtitle: 'منصة متخصصة لدعم الأطفال الذين يعانون من صعوبات تعلم الرياضيات',
    exploreGames: 'استكشف الألعاب التعليمية',
    startDiagnostic: 'ابدأ التشخيص الآن',
    findSpecialist: 'ابحث عن أخصائي',

    // Diagnostic
    diagnosticTest: 'التشخيص',
    fathiTest: 'مقياس فتحي الزيات',
    ravenTest: 'مصفوفات رافن',
    startTest: 'ابدأ الاختبار',

    // Test results
    diagnosticReport: 'التقرير التشخيصي الشامل',
    strengths: 'نقاط القوة',
    weaknesses: 'مجالات التحسين',
    recommendations: 'التوصيات والخطوات القادمة',
    downloadPDF: 'تحميل التقرير PDF',
    anotherTest: 'اختبار آخر',

    // Language
    language: 'اللغة',
  },
  en: {
    // Navigation
    home: 'Home',
    games: 'Educational Games',
    diagnostic: 'Diagnostic',
    gps: 'Find a Specialist',
    forum: 'Forum',

    // Home page
    welcome: 'Welcome to Math Learning Platform',
    subtitle: 'A specialized platform to support children with math learning difficulties',
    exploreGames: 'Explore Educational Games',
    startDiagnostic: 'Start Diagnostic Test',
    findSpecialist: 'Find a Specialist',

    // Diagnostic
    diagnosticTest: 'Diagnostic Test',
    fathiTest: 'Fathi Al-Zayat Scale',
    ravenTest: 'Raven\'s Matrices',
    startTest: 'Start Test',

    // Test results
    diagnosticReport: 'Comprehensive Diagnostic Report',
    strengths: 'Strengths',
    weaknesses: 'Areas for Improvement',
    recommendations: 'Recommendations and Next Steps',
    downloadPDF: 'Download Report as PDF',
    anotherTest: 'Another Test',

    // Language
    language: 'Language',
  },
  fr: {
    // Navigation
    home: 'Accueil',
    games: 'Jeux Éducatifs',
    diagnostic: 'Diagnostic',
    gps: 'Trouver un Spécialiste',
    forum: 'Forum',

    // Home page
    welcome: 'Bienvenue sur la Plateforme d\'Apprentissage Mathématique',
    subtitle: 'Une plateforme spécialisée pour soutenir les enfants ayant des difficultés d\'apprentissage en mathématiques',
    exploreGames: 'Explorer les Jeux Éducatifs',
    startDiagnostic: 'Commencer le Test de Diagnostic',
    findSpecialist: 'Trouver un Spécialiste',

    // Diagnostic
    diagnosticTest: 'Test de Diagnostic',
    fathiTest: 'Échelle de Fathi Al-Zayat',
    ravenTest: 'Matrices de Raven',
    startTest: 'Commencer le Test',

    // Test results
    diagnosticReport: 'Rapport de Diagnostic Complet',
    strengths: 'Points Forts',
    weaknesses: 'Domaines à Améliorer',
    recommendations: 'Recommandations et Prochaines Étapes',
    downloadPDF: 'Télécharger le Rapport en PDF',
    anotherTest: 'Autre Test',

    // Language
    language: 'Langue',
  },
};

export const getTranslation = (lang: Language, key: keyof typeof translations.ar): string => {
  return translations[lang][key] || translations.ar[key] || key;
};
