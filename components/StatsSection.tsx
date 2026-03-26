// components/StatsSection.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart3, Target, Trophy, CheckCircle2 } from 'lucide-react';
import { GoalData } from './AddGoalWizard';
import { RoutineActivity } from './RoutineBuilderModal';
import { useLanguage } from '@/contexts/LanguageContext';

type TimeRange = 'day' | 'week' | 'month' | 'year' | 'lifetime';

export function StatsSection({ goals, routine }: { goals: GoalData[], routine: RoutineActivity[] }) {
  const [range, setRange] = useState<TimeRange>('week');
  const { language } = useLanguage();

  const doneGoals = goals.filter(g => g.status === 'done');
  const activeGoals = goals.filter(g => g.status === 'active');
  
  // In a real app, we would filter by the selected range using timestamps.
  // For this demo, we'll simulate different numbers based on the range.
  const multiplier = range === 'day' ? 0.1 : range === 'week' ? 0.3 : range === 'month' ? 0.6 : range === 'year' ? 0.9 : 1;
  
  const stats = {
    completedGoals: Math.max(0, Math.round(doneGoals.length * multiplier)),
    activeGoals: activeGoals.length,
    routineCompletion: Math.round(75 * multiplier), // Simulated percentage
  };

  const rangeLabels = {
    day: language === 'ar' ? 'يوم' : 'Tag',
    week: language === 'ar' ? 'أسبوع' : 'Woche',
    month: language === 'ar' ? 'شهر' : 'Monat',
    year: language === 'ar' ? 'سنة' : 'Jahr',
    lifetime: language === 'ar' ? 'الكل' : 'Alle'
  };

  return (
    <section className={`mb-12 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <BarChart3 className="text-emerald-400" size={20} />
          {language === 'ar' ? 'إحصائيات الإنجاز' : 'Erfolgsstatistiken'}
        </h2>
        
        <div className="bg-slate-800 rounded-lg p-1 flex text-xs">
          {(['day', 'week', 'month', 'year', 'lifetime'] as TimeRange[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                range === r ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {rangeLabels[r]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <motion.div 
          key={`goals-${range}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex flex-col items-center justify-center text-center"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-2">
            <Trophy size={20} />
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.completedGoals}</div>
          <div className="text-xs text-slate-400">{language === 'ar' ? 'أهداف منجزة' : 'Erledigte Ziele'}</div>
        </motion.div>

        <motion.div 
          key={`active-${range}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex flex-col items-center justify-center text-center"
        >
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 mb-2">
            <Target size={20} />
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.activeGoals}</div>
          <div className="text-xs text-slate-400">{language === 'ar' ? 'أهداف حالية' : 'Aktuelle Ziele'}</div>
        </motion.div>

        <motion.div 
          key={`routine-${range}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex flex-col items-center justify-center text-center"
        >
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-2">
            <CheckCircle2 size={20} />
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.routineCompletion}%</div>
          <div className="text-xs text-slate-400">{language === 'ar' ? 'التزام بالروتين' : 'Routine-Einhaltung'}</div>
        </motion.div>
      </div>
    </section>
  );
}
