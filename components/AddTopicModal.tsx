// components/AddTopicModal.tsx
'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, X, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export type TopicData = {
  id: string;
  title: string;
  outline: string[];
  details: string;
  status: 'learning' | 'mastered';
};

export function AddTopicModal({ onComplete, onClose }: { onComplete: (topic: TopicData) => void, onClose: () => void }) {
  const { language } = useLanguage();
  const [title, setTitle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!title.trim()) return;
    
    setIsGenerating(true);
    setError('');

    try {
      // Simulate network delay for generating content
      setTimeout(() => {
        onComplete({
          id: crypto.randomUUID(),
          title: title,
          outline: language === 'ar' ? [
            "مقدمة أساسية عن الموضوع",
            "المفاهيم والمصطلحات الرئيسية",
            "التطبيقات العملية والأمثلة",
            "المصادر المتقدمة للتعلم",
            "تطبيق ما تعلمته في مشروع صغير"
          ] : [
            "Grundlegende Einführung in das Thema",
            "Schlüsselkonzepte und Terminologie",
            "Praktische Anwendungen und Beispiele",
            "Erweiterte Lernressourcen",
            "Anwendung des Gelernten in einem kleinen Projekt"
          ],
          details: language === 'ar' 
            ? `هذا ملخص شامل لموضوع "${title}". للبدء في تعلم هذا الموضوع، من المهم فهم الأساسيات أولاً قبل الانتقال إلى التفاصيل المعقدة. \n\nيعتبر هذا الموضوع من المجالات المهمة التي تتطلب الممارسة المستمرة والاطلاع على أحدث المصادر. ابدأ بتخصيص وقت يومي للتعلم، وحاول تطبيق ما تتعلمه عملياً لترسيخ المعلومات.`
            : `Dies ist eine umfassende Zusammenfassung zum Thema "${title}". Um mit dem Erlernen dieses Themas zu beginnen, ist es wichtig, zuerst die Grundlagen zu verstehen, bevor man zu komplexen Details übergeht. \n\nDieses Thema ist ein wichtiger Bereich, der kontinuierliche Übung und das Verfolgen der neuesten Ressourcen erfordert. Beginne damit, täglich Zeit zum Lernen einzuplanen, und versuche, das Gelernte praktisch anzuwenden, um die Informationen zu festigen.`,
          status: 'learning'
        });
        setIsGenerating(false);
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(language === 'ar' ? 'حدث خطأ أثناء إعداد المخطط. يرجى المحاولة مرة أخرى.' : 'Beim Erstellen des Plans ist ein Fehler aufgetreten. Bitte versuche es erneut.');
      setIsGenerating(false);
    }
  };

  return (
    <div className={`fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-700"
      >
        <div className="p-6">
          <div className={`flex justify-between items-center mb-6 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <h2 className="text-xl font-bold text-emerald-400 flex items-center gap-2">
              <BookOpen size={24} />
              {language === 'ar' ? 'موضوع جديد للتعلم' : 'Neues Lernthema'}
            </h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-400 mb-2">{language === 'ar' ? 'ماذا تريد أن تتعلم؟' : 'Was möchtest du lernen?'}</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder={language === 'ar' ? "مثال: الذكاء الاصطناعي، تاريخ الأندلس..." : "Z.B.: Künstliche Intelligenz, Geschichte Andalusiens..."}
              className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
              autoFocus
              disabled={isGenerating}
              onKeyDown={e => e.key === 'Enter' && handleGenerate()}
            />
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>

          <button
            onClick={handleGenerate}
            disabled={!title.trim() || isGenerating}
            className={`w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:text-slate-500 text-slate-950 font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                {language === 'ar' ? 'جاري إعداد المخطط...' : 'Plan wird erstellt...'}
              </>
            ) : (
              <>
                <Sparkles size={20} />
                {language === 'ar' ? 'توليد خطة التعلم' : 'Lernplan generieren'}
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
