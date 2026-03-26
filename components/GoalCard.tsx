// components/GoalCard.tsx
'use client';

import { motion } from 'motion/react';
import { CheckCircle2, Target, Calendar } from 'lucide-react';
import { GoalData } from './AddGoalWizard';
import { useLanguage } from '@/contexts/LanguageContext';

export function GoalCard({ goal, onMarkDone }: { goal: GoalData, onMarkDone: (id: string) => void }) {
  const { language } = useLanguage();
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-emerald-500/50 transition-colors group relative overflow-hidden ${language === 'ar' ? 'text-right' : 'text-left'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
            <Target size={20} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">{goal.title}</h3>
            <span className="text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded-md">{goal.type}</span>
          </div>
        </div>
        {goal.status === 'active' && (
          <button
            onClick={() => onMarkDone(goal.id)}
            className="text-slate-500 hover:text-emerald-400 transition-colors shrink-0"
            title={language === 'ar' ? 'تحديد كمنجز' : 'Als erledigt markieren'}
          >
            <CheckCircle2 size={24} />
          </button>
        )}
        {goal.status === 'done' && (
          <div className="text-amber-400 shrink-0">
            <CheckCircle2 size={24} className="fill-amber-400/20" />
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-2 text-sm text-slate-400 mt-4">
        <Calendar size={14} />
        <span>{goal.date || (language === 'ar' ? 'غير محدد' : 'Nicht festgelegt')}</span>
      </div>
      
      {goal.status === 'done' && (
        <div className={`absolute inset-0 bg-gradient-to-${language === 'ar' ? 'l' : 'r'} from-amber-500/10 to-transparent pointer-events-none`} />
      )}
    </motion.div>
  );
}
