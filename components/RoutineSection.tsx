// components/RoutineSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Circle, Sun, Moon, Briefcase, BookOpen, Dumbbell, Coffee, Brain, Gamepad2, Clock } from 'lucide-react';
import { RoutineActivity, ActivityType } from './RoutineBuilderModal';
import { useLanguage } from '@/contexts/LanguageContext';

export function RoutineSection({ activities, onEdit, compact = false }: { activities: RoutineActivity[], onEdit: () => void, compact?: boolean }) {
  const [currentDay, setCurrentDay] = useState(new Date().getDay());
  const { language, t } = useLanguage();
  const [completedActivities, setCompletedActivities] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const lastSavedDate = localStorage.getItem('routineDate');
      const today = new Date().toDateString();
      if (lastSavedDate !== today) {
        localStorage.setItem('routineDate', today);
        localStorage.setItem('completedActivities', JSON.stringify([]));
        return [];
      }
      const saved = localStorage.getItem('completedActivities');
      if (saved) return JSON.parse(saved);
    }
    return [];
  });

  useEffect(() => {
    // Update current day occasionally
    const interval = setInterval(() => {
      setCurrentDay(new Date().getDay());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const toggleComplete = (id: string) => {
    const newCompleted = completedActivities.includes(id)
      ? completedActivities.filter(aId => aId !== id)
      : [...completedActivities, id];
      
    setCompletedActivities(newCompleted);
    localStorage.setItem('completedActivities', JSON.stringify(newCompleted));
  };

  const todayActivities = activities
    .filter(a => a.days.includes(currentDay))
    .sort((a, b) => a.time.localeCompare(b.time));

  // Find the next activity that is not completed
  const nextActivity = todayActivities.find(a => !completedActivities.includes(a.id));

  const getIcon = (type: ActivityType) => {
    switch (type) {
      case 'wake': return <Sun size={18} />;
      case 'sleep': return <Moon size={18} />;
      case 'work': return <Briefcase size={18} />;
      case 'study': return <BookOpen size={18} />;
      case 'exercise': return <Dumbbell size={18} />;
      case 'meal': return <Coffee size={18} />;
      case 'learning': return <Brain size={18} />;
      case 'leisure': return <Gamepad2 size={18} />;
      default: return <Clock size={18} />;
    }
  };

  if (activities.length === 0) {
    if (compact) return null;
    return (
      <section className={`mb-12 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <Calendar className="text-emerald-400" size={20} />
            {t('routine.title')}
          </h2>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 border-dashed rounded-2xl p-8 text-center">
          <p className="text-slate-400 mb-4">{t('routine.empty')}</p>
          <button
            onClick={onEdit}
            className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-xl transition-colors text-sm font-medium"
          >
            {language === 'ar' ? 'إعداد البرنامج' : 'Programm einrichten'}
          </button>
        </div>
      </section>
    );
  }

  if (compact) {
    if (!nextActivity) return null;
    
    return (
      <section className={`mb-12 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <Clock className="text-emerald-400" size={20} />
          {language === 'ar' ? 'النشاط التالي' : 'Nächste Aktivität'}
        </h2>
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => toggleComplete(nextActivity.id)}
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors bg-slate-700 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10"
            >
              <Circle size={28} />
            </button>
            <div>
              <div className="flex items-center gap-2 text-emerald-400 mb-1">
                {getIcon(nextActivity.type)}
                <span className="font-medium text-white">{nextActivity.title}</span>
              </div>
              <div className="text-sm text-slate-400 font-mono">{nextActivity.time}</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`mb-12 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Calendar className="text-emerald-400" size={20} />
          {t('routine.title')}
        </h2>
        <button
          onClick={onEdit}
          className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
        >
          {t('general.edit')}
        </button>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
        {todayActivities.length === 0 ? (
          <p className="text-slate-400 text-center py-4">{language === 'ar' ? 'لا توجد نشاطات مبرمجة لهذا اليوم.' : 'Keine Aktivitäten für heute geplant.'}</p>
        ) : (
          <div className="space-y-4 relative before:absolute before:inset-y-2 before:right-3.5 before:w-0.5 before:bg-slate-700">
            {todayActivities.map((activity) => {
              const isCompleted = completedActivities.includes(activity.id);
              return (
                <div key={activity.id} className="flex items-center gap-4 relative z-10">
                  <button
                    onClick={() => toggleComplete(activity.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors bg-slate-800 ${
                      isCompleted ? 'text-emerald-400' : 'text-slate-500 hover:text-emerald-400/50'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                  </button>
                  
                  <div className={`flex-1 flex items-center justify-between p-3 rounded-xl transition-all ${
                    isCompleted ? 'bg-slate-900/30 opacity-60' : 'bg-slate-900/80 border border-slate-700/50'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isCompleted ? 'bg-slate-800 text-slate-500' : 'bg-slate-800 text-emerald-400'
                      }`}>
                        {getIcon(activity.type)}
                      </div>
                      <span className={`font-medium ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                        {activity.title}
                      </span>
                    </div>
                    <span className={`text-sm font-mono ${isCompleted ? 'text-slate-600' : 'text-emerald-400/80'}`}>
                      {activity.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
