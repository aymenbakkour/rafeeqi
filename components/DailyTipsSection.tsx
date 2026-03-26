// components/DailyTipsSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Lightbulb, BookOpen } from 'lucide-react';
import { UserProfile } from './Onboarding';
import { TopicData } from './AddTopicModal';
import { useLanguage } from '@/contexts/LanguageContext';

const FALLBACK_TIPS_AR = [
  "ابدأ يومك بكوب من الماء الدافئ لتنشيط الدورة الدموية.",
  "خصص 15 دقيقة يومياً لقراءة كتاب جديد.",
  "اكتب 3 أشياء تشعر بالامتنان لها كل صباح.",
  "قسّم أهدافك الكبيرة إلى مهام صغيرة يسهل إنجازها.",
  "خذ استراحة قصيرة كل 45 دقيقة من العمل للتركيز بشكل أفضل."
];

const FALLBACK_FACTS_AR = [
  "هل تعلم أن الدماغ البشري يستهلك 20% من طاقة الجسم رغم أنه يمثل 2% فقط من وزنه؟",
  "التعلم المستمر يساهم في بناء روابط عصبية جديدة في الدماغ ويحميه من الشيخوخة.",
  "النوم الكافي (7-8 ساعات) يعزز قدرة الدماغ على الاحتفاظ بالمعلومات الجديدة.",
  "الرياضة المنتظمة تزيد من إفراز هرمون الدوبامين الذي يحسن المزاج والتركيز.",
  "قراءة 20 دقيقة يومياً تعادل قراءة 1.8 مليون كلمة في السنة."
];

const FALLBACK_TIPS_DE = [
  "Beginnen Sie Ihren Tag mit einem Glas warmem Wasser, um den Kreislauf anzuregen.",
  "Nehmen Sie sich täglich 15 Minuten Zeit, um ein neues Buch zu lesen.",
  "Schreiben Sie jeden Morgen 3 Dinge auf, für die Sie dankbar sind.",
  "Teilen Sie Ihre großen Ziele in kleine, leicht zu bewältigende Aufgaben auf.",
  "Machen Sie alle 45 Minuten eine kurze Pause, um sich besser zu konzentrieren."
];

const FALLBACK_FACTS_DE = [
  "Wussten Sie, dass das menschliche Gehirn 20 % der Körperenergie verbraucht, obwohl es nur 2 % seines Gewichts ausmacht?",
  "Kontinuierliches Lernen trägt zum Aufbau neuer neuronaler Verbindungen im Gehirn bei und schützt es vor Alterung.",
  "Ausreichend Schlaf (7-8 Stunden) verbessert die Fähigkeit des Gehirns, neue Informationen zu speichern.",
  "Regelmäßige Bewegung erhöht die Ausschüttung des Hormons Dopamin, was die Stimmung und Konzentration verbessert.",
  "20 Minuten tägliches Lesen entspricht dem Lesen von 1,8 Millionen Wörtern pro Jahr."
];

export function DailyTipsSection({ profile, topics }: { profile: UserProfile | null, topics: TopicData[] }) {
  const [dailyTip, setDailyTip] = useState('');
  const [learningFact, setLearningFact] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { language } = useLanguage();

  useEffect(() => {
    if (!profile) return;

    const generateDailyContent = () => {
      const cacheKey = `dailyContent_${language}_${new Date().toDateString()}`;
      const cached = localStorage.getItem(cacheKey);
      
      if (cached) {
        const data = JSON.parse(cached);
        setDailyTip(data.tip);
        setLearningFact(data.fact);
        setIsLoading(false);
        return;
      }

      // Generate random index based on current day to keep it consistent for the day
      const dayIndex = new Date().getDay();
      const tips = language === 'ar' ? FALLBACK_TIPS_AR : FALLBACK_TIPS_DE;
      const facts = language === 'ar' ? FALLBACK_FACTS_AR : FALLBACK_FACTS_DE;
      const tipIndex = dayIndex % tips.length;
      const factIndex = dayIndex % facts.length;

      const data = {
        tip: tips[tipIndex],
        fact: facts[factIndex]
      };

      setDailyTip(data.tip);
      setLearningFact(data.fact);
      localStorage.setItem(cacheKey, JSON.stringify(data));
      setIsLoading(false);
    };

    // Simulate slight loading delay for effect
    const timer = setTimeout(() => {
      generateDailyContent();
    }, 500);

    return () => clearTimeout(timer);
  }, [profile, topics, language]);

  return (
    <section className="mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Daily Tip Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`bg-slate-800 border border-slate-700 rounded-2xl p-5 flex flex-col ${language === 'ar' ? 'text-right' : 'text-left'}`}
        >
          <div className="flex items-center gap-2 text-amber-400 mb-3">
            <Lightbulb size={18} />
            <span className="font-medium text-sm">{language === 'ar' ? 'نصيحة اليوم' : 'Tipp des Tages'}</span>
          </div>
          <div className="flex-1 flex items-center">
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            ) : (
              <p className="text-slate-300 text-sm leading-relaxed">{dailyTip}</p>
            )}
          </div>
        </motion.div>

        {/* Learning Fact Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`bg-slate-800 border border-slate-700 rounded-2xl p-5 flex flex-col ${language === 'ar' ? 'text-right' : 'text-left'}`}
        >
          <div className="flex items-center gap-2 text-blue-400 mb-3">
            <BookOpen size={18} />
            <span className="font-medium text-sm">{language === 'ar' ? 'معلومة سريعة' : 'Wissenschaftlicher Fakt'}</span>
          </div>
          <div className="flex-1 flex items-center">
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            ) : (
              <p className="text-slate-300 text-sm leading-relaxed">{learningFact}</p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
