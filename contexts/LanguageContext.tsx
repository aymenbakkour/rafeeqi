'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Navigation & Tabs
    'nav.home': 'الرئيسية',
    'nav.routine': 'الروتين',
    'nav.topics': 'المواضيع',
    'nav.science': 'العلم',
    'nav.profile': 'الملف الشخصي',
    'nav.add': 'إضافة',
    
    // Profile
    'profile.title': 'الملف الشخصي',
    'profile.name': 'الاسم',
    'profile.gender': 'الجنس',
    'profile.male': 'ذكر',
    'profile.female': 'أنثى',
    'profile.birthDate': 'تاريخ الميلاد',
    'profile.location': 'المدينة / الدولة',
    'profile.interests': 'الاهتمامات',
    'profile.mainGoal': 'الهدف الأكبر',
    'profile.learningTopic': 'الموضوع الذي تود تعلمه',
    'profile.save': 'حفظ التغييرات',
    'profile.language': 'لغة التطبيق',
    'profile.lang.ar': 'العربية',
    'profile.lang.de': 'الألمانية (Deutsch)',
    
    // Onboarding
    'onboarding.welcome': 'أهلاً بك في رفيقي',
    'onboarding.step1.title': 'ما هو اسمك؟',
    'onboarding.step1.desc': 'لنتعرف عليك أكثر ونخصص تجربتك.',
    'onboarding.step1.placeholder': 'اكتب اسمك هنا...',
    'onboarding.step2.title': 'معلومات إضافية',
    'onboarding.step2.desc': 'تساعدنا هذه المعلومات في تقديم نصائح مخصصة لك.',
    'onboarding.step3.title': 'اختر صورة شخصية',
    'onboarding.step3.desc': 'أضف لمسة شخصية لحسابك (اختياري).',
    'onboarding.step4.title': 'ما هي اهتماماتك؟',
    'onboarding.step4.desc': 'اختر حتى 3 اهتمامات لنقترح عليك أهدافاً مناسبة.',
    'onboarding.step5.title': 'ما هو هدفك الأكبر حالياً؟',
    'onboarding.step5.desc': 'سنساعدك في تقسيمه إلى خطوات صغيرة.',
    'onboarding.step5.placeholder': 'مثال: تعلم لغة جديدة، إنقاص وزني، قراءة 10 كتب...',
    'onboarding.step6.title': 'ما هو الموضوع الذي تود تعلمه؟',
    'onboarding.step6.desc': 'سنقدم لك معلومات يومية حول هذا الموضوع.',
    'onboarding.step6.placeholder': 'مثال: الذكاء الاصطناعي، التاريخ الإسلامي، الفضاء...',
    'onboarding.next': 'التالي',
    'onboarding.start': 'ابدأ رحلتك',
    
    // Daily Info
    'daily.today': 'اليوم',
    'daily.weather.sunny': 'مشمس',
    'daily.weather.cloudy': 'غائم جزئياً',
    'daily.weather.rainy': 'ممطر',
    'daily.weather.snowy': 'مثلج',
    
    // Prayer Times
    'prayer.title': 'أوقات الصلاة',
    'prayer.fajr': 'الفجر',
    'prayer.sunrise': 'الشروق',
    'prayer.dhuhr': 'الظهر',
    'prayer.asr': 'العصر',
    'prayer.maghrib': 'المغرب',
    'prayer.isha': 'العشاء',
    'prayer.next': 'باقي لـ',
    'prayer.error': 'حدث خطأ أثناء جلب أوقات الصلاة.',
    
    // Work Status
    'work.status': 'حالة العمل',
    'work.shift.morning': 'صباحي',
    'work.shift.evening': 'مسائي',
    'work.shift.night': 'ليلي',
    'work.shift.off': 'إجازة',
    'work.checkin': 'تسجيل الحضور',
    'work.checkout': 'تسجيل الانصراف',
    'work.working': 'في العمل',
    'work.notWorking': 'خارج العمل',
    'work.schedule': 'جدول العمل',
    
    // Goals
    'goals.title': 'أهدافي',
    'goals.add': 'إضافة هدف',
    'goals.empty': 'لم تضف أي أهداف بعد. ابدأ الآن!',
    
    // Routine
    'routine.title': 'الروتين اليومي',
    'routine.add': 'إضافة عادة',
    'routine.empty': 'لم تضف أي عادات بعد.',
    
    // Topics
    'topics.title': 'مواضيع التعلم',
    'topics.add': 'إضافة موضوع',
    'topics.empty': 'لم تضف أي مواضيع بعد.',
    
    // Science
    'science.title': 'معلومة علمية',
    
    // General
    'general.save': 'حفظ',
    'general.cancel': 'إلغاء',
    'general.delete': 'حذف',
    'general.edit': 'تعديل',
    'general.close': 'إغلاق',
  },
  de: {
    // Navigation & Tabs
    'nav.home': 'Startseite',
    'nav.routine': 'Routine',
    'nav.topics': 'Themen',
    'nav.science': 'Wissenschaft',
    'nav.profile': 'Profil',
    'nav.add': 'Hinzufügen',
    
    // Profile
    'profile.title': 'Profil',
    'profile.name': 'Name',
    'profile.gender': 'Geschlecht',
    'profile.male': 'Männlich',
    'profile.female': 'Weiblich',
    'profile.birthDate': 'Geburtsdatum',
    'profile.location': 'Stadt / Land',
    'profile.interests': 'Interessen',
    'profile.mainGoal': 'Hauptziel',
    'profile.learningTopic': 'Thema zum Lernen',
    'profile.save': 'Änderungen speichern',
    'profile.language': 'App-Sprache',
    'profile.lang.ar': 'Arabisch (العربية)',
    'profile.lang.de': 'Deutsch',
    
    // Onboarding
    'onboarding.welcome': 'Willkommen bei Rafeeqi',
    'onboarding.step1.title': 'Wie heißt du?',
    'onboarding.step1.desc': 'Lass uns dich besser kennenlernen.',
    'onboarding.step1.placeholder': 'Schreibe deinen Namen hier...',
    'onboarding.step2.title': 'Zusätzliche Informationen',
    'onboarding.step2.desc': 'Diese Informationen helfen uns, dir personalisierte Tipps zu geben.',
    'onboarding.step3.title': 'Wähle ein Profilbild',
    'onboarding.step3.desc': 'Füge deinem Konto eine persönliche Note hinzu (optional).',
    'onboarding.step4.title': 'Was sind deine Interessen?',
    'onboarding.step4.desc': 'Wähle bis zu 3 Interessen, um passende Ziele vorzuschlagen.',
    'onboarding.step5.title': 'Was ist dein größtes Ziel derzeit?',
    'onboarding.step5.desc': 'Wir helfen dir, es in kleine Schritte zu unterteilen.',
    'onboarding.step5.placeholder': 'Beispiel: Neue Sprache lernen, abnehmen, 10 Bücher lesen...',
    'onboarding.step6.title': 'Welches Thema möchtest du lernen?',
    'onboarding.step6.desc': 'Wir geben dir täglich Informationen zu diesem Thema.',
    'onboarding.step6.placeholder': 'Beispiel: KI, Islamische Geschichte, Weltraum...',
    'onboarding.next': 'Weiter',
    'onboarding.start': 'Reise beginnen',
    
    // Daily Info
    'daily.today': 'Heute',
    'daily.weather.sunny': 'Sonnig',
    'daily.weather.cloudy': 'Teilweise bewölkt',
    'daily.weather.rainy': 'Regnerisch',
    'daily.weather.snowy': 'Schneebedeckt',
    
    // Prayer Times
    'prayer.title': 'Gebetszeiten',
    'prayer.fajr': 'Fadschr',
    'prayer.sunrise': 'Sonnenaufgang',
    'prayer.dhuhr': 'Dhuhr',
    'prayer.asr': 'Asr',
    'prayer.maghrib': 'Maghrib',
    'prayer.isha': 'Ischa',
    'prayer.next': 'Verbleibend für',
    'prayer.error': 'Fehler beim Abrufen der Gebetszeiten.',
    
    // Work Status
    'work.status': 'Arbeitsstatus',
    'work.shift.morning': 'Morgenschicht',
    'work.shift.evening': 'Abendschicht',
    'work.shift.night': 'Nachtschicht',
    'work.shift.off': 'Frei',
    'work.checkin': 'Einchecken',
    'work.checkout': 'Auschecken',
    'work.working': 'Bei der Arbeit',
    'work.notWorking': 'Nicht bei der Arbeit',
    'work.schedule': 'Arbeitsplan',
    
    // Goals
    'goals.title': 'Meine Ziele',
    'goals.add': 'Ziel hinzufügen',
    'goals.empty': 'Du hast noch keine Ziele hinzugefügt. Fang jetzt an!',
    
    // Routine
    'routine.title': 'Tägliche Routine',
    'routine.add': 'Gewohnheit hinzufügen',
    'routine.empty': 'Du hast noch keine Gewohnheiten hinzugefügt.',
    
    // Topics
    'topics.title': 'Lernthemen',
    'topics.add': 'Thema hinzufügen',
    'topics.empty': 'Du hast noch keine Themen hinzugefügt.',
    
    // Science
    'science.title': 'Wissenschaftliche Fakten',
    
    // General
    'general.save': 'Speichern',
    'general.cancel': 'Abbrechen',
    'general.delete': 'Löschen',
    'general.edit': 'Bearbeiten',
    'general.close': 'Schließen',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar');

  useEffect(() => {
    const savedLang = localStorage.getItem('app_language') as Language;
    if (savedLang && (savedLang === 'ar' || savedLang === 'de')) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language', lang);
    // Also update document direction
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
