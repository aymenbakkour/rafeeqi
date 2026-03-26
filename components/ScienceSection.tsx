// components/ScienceSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Microscope, RefreshCw, Tag } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

type ScienceFact = {
  category: string;
  title: string;
  content: string;
  tags: string[];
};

const FALLBACK_FACTS_AR: ScienceFact[] = [
  {
    category: "فضاء",
    title: "الثقوب السوداء",
    content: "الثقب الأسود هو منطقة في الفضاء ذات كثافة مهولة وجاذبية قوية جداً بحيث لا يمكن لأي شيء، ولا حتى الضوء، الإفلات منها. تتشكل الثقوب السوداء النجمية عندما تنهار نجوم ضخمة على نفسها في نهاية دورة حياتها.\n\nعلى الرغم من اسمها، الثقوب السوداء ليست فارغة، بل هي كمية هائلة من المادة المضغوطة في مساحة صغيرة جداً. يعتقد العلماء بوجود ثقب أسود هائل الكتلة في مركز معظم المجرات، بما في ذلك مجرتنا درب التبانة.",
    tags: ["فلك", "فيزياء", "نجوم"]
  },
  {
    category: "حيوان",
    title: "الأخطبوط",
    content: "الأخطبوط من أذكى اللافقاريات على وجه الأرض. يمتلك ثلاثة قلوب، ودمه أزرق اللون لاحتوائه على بروتين غني بالنحاس يسمى الهيموسيانين، والذي يساعده على البقاء في بيئات المحيطات الباردة والعميقة.\n\nيتميز الأخطبوط بقدرته المذهلة على التمويه، حيث يمكنه تغيير لون وملمس جلده في أجزاء من الثانية للاندماج مع محيطه أو للتواصل مع الأخطبوطات الأخرى. كما أنه قادر على حل الألغاز واستخدام الأدوات.",
    tags: ["أحياء بحرية", "ذكاء حيواني", "محيطات"]
  },
  {
    category: "تاريخ",
    title: "مكتبة الإسكندرية القديمة",
    content: "كانت مكتبة الإسكندرية الملكية واحدة من أكبر وأهم مكتبات العالم القديم. أُسست في القرن الثالث قبل الميلاد في مدينة الإسكندرية بمصر، وكانت مركزاً رئيسياً للعلم والمعرفة، حيث ضمت مئات الآلاف من اللفائف البردية.\n\nجذبت المكتبة أعظم المفكرين والعلماء في ذلك العصر، مثل إقليدس وأرخميدس. للأسف، دُمرت المكتبة عبر سلسلة من الحرائق والحروب على مر القرون، مما أدى إلى فقدان لا يقدر بثمن للمعرفة القديمة.",
    tags: ["مصر القديمة", "تاريخ العلوم", "مكتبات"]
  },
  {
    category: "ظاهرة طبيعية",
    title: "الشفق القطبي",
    content: "الشفق القطبي (الأورورا) هو مزيج من الألوان الخلابة التي تتشكل على القطبين الشمالي والجنوبي للكرة الأرضية. تحدث هذه الظاهرة نتيجة اصطدام الجسيمات المشحونة القادمة من الشمس مع الغازات في الغلاف الجوي للأرض.\n\nتختلف ألوان الشفق القطبي باختلاف نوع الغاز الذي تصطدم به الجسيمات الشمسية. فالأكسجين ينتج اللون الأخضر والأحمر، بينما ينتج النيتروجين اللون الأزرق والبنفسجي. تعتبر هذه الظاهرة من أجمل العروض الطبيعية على كوكبنا.",
    tags: ["غلاف جوي", "شمس", "طبيعة"]
  }
];

const FALLBACK_FACTS_DE: ScienceFact[] = [
  {
    category: "Weltraum",
    title: "Schwarze Löcher",
    content: "Ein Schwarzes Loch ist eine Region im Weltraum mit einer so enormen Dichte und starken Gravitation, dass nichts, nicht einmal Licht, entkommen kann. Stellare Schwarze Löcher entstehen, wenn massereiche Sterne am Ende ihres Lebenszyklus in sich zusammenfallen.\n\nTrotz ihres Namens sind Schwarze Löcher nicht leer, sondern eine riesige Menge an Materie, die auf kleinstem Raum komprimiert ist. Wissenschaftler glauben, dass sich im Zentrum der meisten Galaxien, einschließlich unserer Milchstraße, ein supermassereiches Schwarzes Loch befindet.",
    tags: ["Astronomie", "Physik", "Sterne"]
  },
  {
    category: "Tiere",
    title: "Der Oktopus",
    content: "Der Oktopus ist eines der intelligentesten wirbellosen Tiere der Erde. Er hat drei Herzen und blaues Blut, da es ein kupferreiches Protein namens Hämocyanin enthält, das ihm hilft, in kalten und tiefen Ozeanumgebungen zu überleben.\n\nDer Oktopus zeichnet sich durch seine erstaunliche Tarnfähigkeit aus. Er kann die Farbe und Textur seiner Haut in Sekundenbruchteilen ändern, um mit seiner Umgebung zu verschmelzen oder mit anderen Oktopussen zu kommunizieren. Er ist auch in der Lage, Rätsel zu lösen und Werkzeuge zu benutzen.",
    tags: ["Meeresbiologie", "Tierintelligenz", "Ozeane"]
  },
  {
    category: "Geschichte",
    title: "Die antike Bibliothek von Alexandria",
    content: "Die königliche Bibliothek von Alexandria war eine der größten und bedeutendsten Bibliotheken der antiken Welt. Sie wurde im 3. Jahrhundert v. Chr. in Alexandria, Ägypten, gegründet und war ein wichtiges Zentrum für Wissenschaft und Wissen, das Hunderttausende von Papyrusrollen beherbergte.\n\nDie Bibliothek zog die größten Denker und Gelehrten jener Zeit an, wie Euklid und Archimedes. Leider wurde die Bibliothek im Laufe der Jahrhunderte durch eine Reihe von Bränden und Kriegen zerstört, was zu einem unschätzbaren Verlust an antikem Wissen führte.",
    tags: ["Altes Ägypten", "Wissenschaftsgeschichte", "Bibliotheken"]
  },
  {
    category: "Naturphänomen",
    title: "Polarlichter",
    content: "Polarlichter (Aurora) sind eine Mischung aus atemberaubenden Farben, die an den Nord- und Südpolen der Erde entstehen. Dieses Phänomen tritt auf, wenn geladene Teilchen von der Sonne mit Gasen in der Erdatmosphäre kollidieren.\n\nDie Farben der Polarlichter variieren je nach Art des Gases, mit dem die Sonnenpartikel kollidieren. Sauerstoff erzeugt grüne und rote Farben, während Stickstoff blaue und violette Farben erzeugt. Dieses Phänomen gilt als eines der schönsten Naturschauspiele auf unserem Planeten.",
    tags: ["Atmosphäre", "Sonne", "Natur"]
  }
];

export function ScienceSection() {
  const { language, t } = useLanguage();
  const [fact, setFact] = useState<ScienceFact | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const generateFact = (forceNew = false) => {
    setIsLoading(true);
    
    const cacheKey = `scienceFact_${new Date().toDateString()}_${language}`;
    const facts = language === 'ar' ? FALLBACK_FACTS_AR : FALLBACK_FACTS_DE;

    if (!forceNew) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setFact(JSON.parse(cached));
        setIsLoading(false);
        return;
      }
    }

    // Simulate network delay
    setTimeout(() => {
      // Pick a random fact
      const randomFact = facts[Math.floor(Math.random() * facts.length)];
      
      setFact(randomFact);
      localStorage.setItem(cacheKey, JSON.stringify(randomFact));
      setIsLoading(false);
    }, 600);
  };

  useEffect(() => {
    // We use a small timeout to avoid setting state synchronously during render
    const timer = setTimeout(() => {
      const cacheKey = `scienceFact_${new Date().toDateString()}_${language}`;
      const cached = localStorage.getItem(cacheKey);
      const facts = language === 'ar' ? FALLBACK_FACTS_AR : FALLBACK_FACTS_DE;

      if (cached) {
        setFact(JSON.parse(cached));
        setIsLoading(false);
      } else {
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        setFact(randomFact);
        localStorage.setItem(cacheKey, JSON.stringify(randomFact));
        setIsLoading(false);
      }
    }, 0);
    
    return () => clearTimeout(timer);
  }, [language]);

  return (
    <section className={`mb-12 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Microscope className="text-purple-400" size={20} />
          {t('science.title')}
        </h2>
        <button
          onClick={() => generateFact(true)}
          disabled={isLoading}
          className="text-slate-400 hover:text-purple-400 transition-colors disabled:opacity-50"
          title={language === 'ar' ? 'توليد معلومة جديدة' : 'Neue Information generieren'}
        >
          <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
        </button>
      </div>

      {isLoading && !fact ? (
        <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-12 flex flex-col items-center justify-center text-slate-400">
          <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p>{language === 'ar' ? 'جاري البحث في الموسوعة...' : 'Suche in der Enzyklopädie...'}</p>
        </div>
      ) : fact ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden"
        >
          <div className={`bg-gradient-to-r ${language === 'ar' ? 'from-purple-900/40 to-slate-800' : 'from-slate-800 to-purple-900/40'} p-6 border-b border-slate-700`}>
            <div className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium mb-3">
              {fact.category}
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{fact.title}</h3>
          </div>
          
          <div className="p-6">
            <div className="prose prose-invert max-w-none mb-6">
              {fact.content.split('\n').map((paragraph, idx) => (
                paragraph.trim() && <p key={idx} className="text-slate-300 leading-relaxed mb-4">{paragraph}</p>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/50">
              {fact.tags.map((tag, idx) => (
                <div key={idx} className="flex items-center gap-1 text-xs text-slate-400 bg-slate-900/50 px-3 py-1.5 rounded-lg">
                  <Tag size={12} />
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-8 text-center text-red-400">
          {language === 'ar' ? 'تعذر تحميل المعلومة. حاول مرة أخرى.' : 'Information konnte nicht geladen werden. Bitte versuche es erneut.'}
        </div>
      )}
    </section>
  );
}
