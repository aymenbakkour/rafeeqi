// components/TopicCard.tsx
'use client';

import { motion } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { TopicData } from './AddTopicModal';
import { useLanguage } from '@/contexts/LanguageContext';

export function TopicCard({ topic, onClick, onMarkMastered }: { topic: TopicData, onClick: () => void, onMarkMastered: (id: string) => void }) {
  const { language } = useLanguage();
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-emerald-500/50 transition-colors group relative overflow-hidden cursor-pointer flex flex-col h-full ${language === 'ar' ? 'text-right' : 'text-left'}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
            <BookOpen size={20} />
          </div>
          <h3 className="font-bold text-lg text-white line-clamp-2">{topic.title}</h3>
        </div>
        {topic.status === 'learning' ? (
          <button
            onClick={(e) => { e.stopPropagation(); onMarkMastered(topic.id); }}
            className="text-slate-500 hover:text-emerald-400 transition-colors shrink-0"
            title={language === 'ar' ? 'تحديد كمتقن' : 'Als gemeistert markieren'}
          >
            <CheckCircle2 size={24} />
          </button>
        ) : (
          <div className="text-amber-400 shrink-0">
            <CheckCircle2 size={24} className="fill-amber-400/20" />
          </div>
        )}
      </div>
      
      <div className="flex-1">
        <p className="text-sm text-slate-400 line-clamp-3 mb-4">
          {topic.details}
        </p>
      </div>
      
      <div className="flex items-center justify-between text-sm text-emerald-400 mt-auto pt-4 border-t border-slate-700/50">
        <span>{topic.outline.length} {language === 'ar' ? 'خطوات للتعلم' : 'Lernschritte'}</span>
        {language === 'ar' ? (
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        ) : (
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        )}
      </div>
      
      {topic.status === 'mastered' && (
        <div className={`absolute inset-0 bg-gradient-to-${language === 'ar' ? 'l' : 'r'} from-amber-500/10 to-transparent pointer-events-none`} />
      )}
    </motion.div>
  );
}
