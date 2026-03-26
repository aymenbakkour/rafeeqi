// components/TopicDetailsModal.tsx
'use client';

import { motion } from 'motion/react';
import { X, BookOpen, CheckCircle2, List } from 'lucide-react';
import { TopicData } from './AddTopicModal';
import { useLanguage } from '@/contexts/LanguageContext';

export function TopicDetailsModal({ topic, onClose }: { topic: TopicData, onClose: () => void }) {
  const { language } = useLanguage();

  return (
    <div className={`fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[200] flex items-center justify-center p-4 md:p-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden border border-slate-700 flex flex-col"
      >
        <div className={`flex justify-between items-center p-6 border-b border-slate-700 bg-slate-800/80 sticky top-0 z-10 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
              <BookOpen size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{topic.title}</h2>
              <span className="text-sm text-emerald-400">{language === 'ar' ? 'مخطط التعلم الشامل' : 'Umfassender Lernplan'}</span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors bg-slate-700/50 p-2 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-8">
          {/* Outline Section */}
          <section>
            <h3 className={`text-xl font-bold text-white mb-4 flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
              <List className="text-amber-400 shrink-0" size={24} />
              {language === 'ar' ? 'مخطط التعلم' : 'Lernplan'}
            </h3>
            <div className="space-y-3">
              {topic.outline.map((step, idx) => (
                <div key={idx} className={`flex items-start gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400 font-bold shrink-0 border border-slate-700">
                    {idx + 1}
                  </div>
                  <p className={`text-slate-200 leading-relaxed pt-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{step}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Details Section */}
          <section>
            <h3 className={`text-xl font-bold text-white mb-4 flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
              <BookOpen className="text-emerald-400 shrink-0" size={24} />
              {language === 'ar' ? 'المعلومات الشاملة' : 'Umfassende Informationen'}
            </h3>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50">
              <p className={`text-slate-300 leading-loose whitespace-pre-wrap ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {topic.details}
              </p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
