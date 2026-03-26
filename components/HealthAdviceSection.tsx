// components/HealthAdviceSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { HeartPulse, Apple, Dumbbell, Sparkles } from 'lucide-react';
import { UserProfile } from './Onboarding';
import { useLanguage } from '@/contexts/LanguageContext';

const getHealthAdvice = (age: number, gender: string, language: string) => {
  if (age < 30) {
    return {
      diet: language === 'ar' ? "ركز على البروتينات الخالية من الدهون والكربوهيدرات المعقدة لبناء العضلات وتوفير الطاقة." : "Konzentriere dich auf magere Proteine und komplexe Kohlenhydrate für den Muskelaufbau und die Energieversorgung.",
      vitamins: language === 'ar' ? "فيتامين د والكالسيوم مهمان لصحة العظام، وأوميغا 3 لدعم صحة الدماغ." : "Vitamin D und Calcium sind wichtig für die Knochengesundheit, Omega-3 zur Unterstützung der Gehirngesundheit.",
      exercise: language === 'ar' ? "مزيج من تمارين المقاومة (3-4 مرات أسبوعياً) وتمارين الكارديو (مرتين أسبوعياً)." : "Eine Mischung aus Krafttraining (3-4 mal pro Woche) und Cardio (zweimal pro Woche).",
      lifestyle: language === 'ar' ? "احرص على النوم 7-8 ساعات وتجنب السهر الطويل، وخصص وقتاً للاسترخاء لتقليل التوتر." : "Achte auf 7-8 Stunden Schlaf, vermeide langes Aufbleiben und nimm dir Zeit zum Entspannen, um Stress abzubauen."
    };
  } else if (age < 50) {
    return {
      diet: language === 'ar' ? "زيادة الألياف وتقليل السكريات المضافة. ركز على الخضروات والفواكه والدهون الصحية." : "Erhöhe die Ballaststoffe und reduziere zugesetzten Zucker. Konzentriere dich auf Gemüse, Obst und gesunde Fette.",
      vitamins: language === 'ar' ? "فيتامين ب12 للطاقة، وفيتامين د، ومضادات الأكسدة (مثل فيتامين سي وهـ)." : "Vitamin B12 für Energie, Vitamin D und Antioxidantien (wie Vitamin C und E).",
      exercise: language === 'ar' ? "تمارين المقاومة للحفاظ على الكتلة العضلية، وتمارين الكارديو المعتدلة لصحة القلب." : "Krafttraining zum Erhalt der Muskelmasse und moderates Cardio für die Herzgesundheit.",
      lifestyle: language === 'ar' ? "إدارة التوتر من خلال التأمل أو اليوجا، وإجراء فحوصات طبية دورية." : "Stressbewältigung durch Meditation oder Yoga und regelmäßige ärztliche Untersuchungen."
    };
  } else {
    return {
      diet: language === 'ar' ? "وجبات غنية بالكالسيوم والألياف، مع تقليل الصوديوم للحفاظ على ضغط الدم." : "Mahlzeiten reich an Calcium und Ballaststoffen, mit reduziertem Natrium zur Aufrechterhaltung des Blutdrucks.",
      vitamins: language === 'ar' ? "الكالسيوم وفيتامين د للعظام، وفيتامين ب12، وأوميغا 3 لصحة القلب والدماغ." : "Calcium und Vitamin D für die Knochen, Vitamin B12 und Omega-3 für die Herz- und Gehirngesundheit.",
      exercise: language === 'ar' ? "تمارين منخفضة التأثير مثل المشي السريع، السباحة، وتمارين التوازن والمرونة." : "Gelenkschonende Übungen wie zügiges Gehen, Schwimmen sowie Gleichgewichts- und Flexibilitätsübungen.",
      lifestyle: language === 'ar' ? "الحفاظ على النشاط الاجتماعي، والنوم الجيد، والفحوصات الطبية المنتظمة." : "Aufrechterhaltung sozialer Aktivitäten, guter Schlaf und regelmäßige ärztliche Untersuchungen."
    };
  }
};

export function HealthAdviceSection({ profile }: { profile: UserProfile | null }) {
  const { language } = useLanguage();
  const [advice, setAdvice] = useState<{
    diet: string;
    vitamins: string;
    exercise: string;
    lifestyle: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!profile?.birthDate || !profile?.gender) return;

    const generateAdvice = () => {
      // Check if we have cached advice for this profile
      const cacheKey = `healthAdvice_${profile.birthDate}_${profile.gender}_${language}`;
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setAdvice(JSON.parse(cached));
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        const birthYear = new Date(profile.birthDate!).getFullYear();
        const currentYear = new Date().getFullYear();
        const age = currentYear - birthYear;
        
        const data = getHealthAdvice(age, profile.gender || 'male', language);
        
        setAdvice(data);
        localStorage.setItem(cacheKey, JSON.stringify(data));
      } catch (err) {
        console.error("Error generating health advice:", err);
        setError(language === 'ar' ? 'تعذر تحميل النصائح الصحية.' : 'Gesundheitstipps konnten nicht geladen werden.');
      } finally {
        setIsLoading(false);
      }
    };

    // Simulate slight loading delay for effect
    const timer = setTimeout(() => {
      generateAdvice();
    }, 500);

    return () => clearTimeout(timer);
  }, [profile?.birthDate, profile?.gender, language]);

  if (!profile?.birthDate || !profile?.gender) {
    return null;
  }

  return (
    <section className={`mb-12 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <HeartPulse className="text-rose-400" size={20} />
        {language === 'ar' ? 'نصائح صحية مخصصة' : 'Personalisierte Gesundheitstipps'}
      </h2>
      <p className="text-slate-400 text-sm mb-6">
        {language === 'ar' ? 'بناءً على عمرك وجنسك، إليك بعض النصائح الصحية المخصصة لك.' : 'Basierend auf deinem Alter und Geschlecht findest du hier einige personalisierte Gesundheitstipps.'}
      </p>

      {isLoading ? (
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center text-slate-400">
          <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p>{language === 'ar' ? 'جاري تحليل بياناتك وتوليد نصائح مخصصة...' : 'Deine Daten werden analysiert und personalisierte Tipps erstellt...'}</p>
        </div>
      ) : error ? (
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-center text-red-400">
          {error}
        </div>
      ) : advice ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-emerald-500/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                <Apple size={20} />
              </div>
              <h3 className="font-bold text-white">{language === 'ar' ? 'النظام الغذائي' : 'Ernährung'}</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{advice.diet}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-amber-500/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                <Sparkles size={20} />
              </div>
              <h3 className="font-bold text-white">{language === 'ar' ? 'الفيتامينات والمكملات' : 'Vitamine & Nahrungsergänzung'}</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{advice.vitamins}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-blue-500/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                <Dumbbell size={20} />
              </div>
              <h3 className="font-bold text-white">{language === 'ar' ? 'الرياضة' : 'Bewegung'}</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{advice.exercise}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-purple-500/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                <HeartPulse size={20} />
              </div>
              <h3 className="font-bold text-white">{language === 'ar' ? 'أسلوب الحياة' : 'Lebensstil'}</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{advice.lifestyle}</p>
          </motion.div>
        </div>
      ) : null}
    </section>
  );
}
