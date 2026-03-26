// components/RoutineBuilderModal.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Copy, Sun, Moon, Briefcase, BookOpen, Dumbbell, Coffee, Brain, Gamepad2, Clock, Trash2, Save, Calendar } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export type ActivityType = 'wake' | 'sleep' | 'work' | 'study' | 'exercise' | 'meal' | 'learning' | 'leisure' | 'custom';

export type RoutineActivity = {
  id: string;
  time: string;
  title: string;
  type: ActivityType;
  days: number[]; // 0-6
};

const ACTIVITY_PRESETS_AR = [
  { type: 'wake', title: 'استيقاظ', icon: Sun, defaultTime: '06:00' },
  { type: 'meal', title: 'فطور', icon: Coffee, defaultTime: '07:00' },
  { type: 'work', title: 'عمل', icon: Briefcase, defaultTime: '08:00' },
  { type: 'study', title: 'دراسة', icon: BookOpen, defaultTime: '08:00' },
  { type: 'meal', title: 'غداء', icon: Coffee, defaultTime: '13:00' },
  { type: 'exercise', title: 'رياضة', icon: Dumbbell, defaultTime: '17:00' },
  { type: 'learning', title: 'تعلم وتطوير', icon: Brain, defaultTime: '19:00' },
  { type: 'meal', title: 'عشاء', icon: Coffee, defaultTime: '20:00' },
  { type: 'leisure', title: 'وقت حر', icon: Gamepad2, defaultTime: '21:00' },
  { type: 'sleep', title: 'نوم', icon: Moon, defaultTime: '22:00' },
] as const;

const ACTIVITY_PRESETS_DE = [
  { type: 'wake', title: 'Aufwachen', icon: Sun, defaultTime: '06:00' },
  { type: 'meal', title: 'Frühstück', icon: Coffee, defaultTime: '07:00' },
  { type: 'work', title: 'Arbeit', icon: Briefcase, defaultTime: '08:00' },
  { type: 'study', title: 'Studium', icon: BookOpen, defaultTime: '08:00' },
  { type: 'meal', title: 'Mittagessen', icon: Coffee, defaultTime: '13:00' },
  { type: 'exercise', title: 'Training', icon: Dumbbell, defaultTime: '17:00' },
  { type: 'learning', title: 'Lernen & Entwicklung', icon: Brain, defaultTime: '19:00' },
  { type: 'meal', title: 'Abendessen', icon: Coffee, defaultTime: '20:00' },
  { type: 'leisure', title: 'Freizeit', icon: Gamepad2, defaultTime: '21:00' },
  { type: 'sleep', title: 'Schlafen', icon: Moon, defaultTime: '22:00' },
] as const;

const DAYS_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const DAYS_DE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

export function RoutineBuilderModal({ 
  initialActivities, 
  onSave, 
  onClose 
}: { 
  initialActivities: RoutineActivity[], 
  onSave: (activities: RoutineActivity[]) => void, 
  onClose: () => void 
}) {
  const { language } = useLanguage();
  const ACTIVITY_PRESETS = language === 'ar' ? ACTIVITY_PRESETS_AR : ACTIVITY_PRESETS_DE;
  const DAYS = language === 'ar' ? DAYS_AR : DAYS_DE;

  const [isWeekly, setIsWeekly] = useState(false);
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());
  const [activities, setActivities] = useState<RoutineActivity[]>(initialActivities || []);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customTime, setCustomTime] = useState('12:00');

  const currentActivities = activities
    .filter(a => isWeekly ? a.days.includes(selectedDay) : true)
    .sort((a, b) => a.time.localeCompare(b.time));

  const handleAddPreset = (preset: typeof ACTIVITY_PRESETS[number]) => {
    const newActivity: RoutineActivity = {
      id: crypto.randomUUID(),
      time: preset.defaultTime,
      title: preset.title,
      type: preset.type as ActivityType,
      days: isWeekly ? [selectedDay] : [0, 1, 2, 3, 4, 5, 6]
    };
    setActivities([...activities, newActivity]);
    setShowAddMenu(false);
  };

  const handleAddCustom = () => {
    if (!customTitle.trim()) return;
    const newActivity: RoutineActivity = {
      id: crypto.randomUUID(),
      time: customTime,
      title: customTitle,
      type: 'custom',
      days: isWeekly ? [selectedDay] : [0, 1, 2, 3, 4, 5, 6]
    };
    setActivities([...activities, newActivity]);
    setCustomTitle('');
    setShowAddMenu(false);
  };

  const handleRemove = (id: string) => {
    if (isWeekly) {
      setActivities(activities.map(a => {
        if (a.id === id) {
          return { ...a, days: a.days.filter(d => d !== selectedDay) };
        }
        return a;
      }).filter(a => a.days.length > 0));
    } else {
      setActivities(activities.filter(a => a.id !== id));
    }
  };

  const handleTimeChange = (id: string, newTime: string) => {
    setActivities(activities.map(a => a.id === id ? { ...a, time: newTime } : a));
  };

  const handleCopyToAllDays = () => {
    const dayActivities = activities.filter(a => a.days.includes(selectedDay));
    const otherActivities = activities.filter(a => !a.days.includes(selectedDay));
    
    const copiedActivities = dayActivities.map(a => ({
      ...a,
      days: [0, 1, 2, 3, 4, 5, 6]
    }));
    
    setActivities([...otherActivities, ...copiedActivities]);
  };

  const getIcon = (type: ActivityType) => {
    const preset = ACTIVITY_PRESETS.find(p => p.type === type);
    const Icon = preset ? preset.icon : Clock;
    return <Icon size={20} />;
  };

  return (
    <div className={`fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[200] flex items-center justify-center p-4 md:p-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden border border-slate-700 flex flex-col"
      >
        <div className={`flex justify-between items-center p-6 border-b border-slate-700 bg-slate-800/80 sticky top-0 z-10 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
              <Calendar size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{language === 'ar' ? 'البرنامج اليومي' : 'Tagesprogramm'}</h2>
              <span className="text-sm text-emerald-400">{language === 'ar' ? 'نظم يومك وحقق أهدافك' : 'Organisiere deinen Tag und erreiche deine Ziele'}</span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors bg-slate-700/50 p-2 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <div className={`flex bg-slate-900 rounded-xl p-1 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <button
              onClick={() => {
                setIsWeekly(false);
                setActivities(activities.map(a => ({ ...a, days: [0, 1, 2, 3, 4, 5, 6] })));
              }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${!isWeekly ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              {language === 'ar' ? 'يومي (نفس الجدول)' : 'Täglich (gleicher Plan)'}
            </button>
            <button
              onClick={() => setIsWeekly(true)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${isWeekly ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              {language === 'ar' ? 'أسبوعي (تخصيص الأيام)' : 'Wöchentlich (Tage anpassen)'}
            </button>
          </div>

          {isWeekly && (
            <div className={`flex gap-2 overflow-x-auto pb-2 snap-x ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
              {DAYS.map((day, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDay(idx)}
                  className={`snap-start shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${selectedDay === idx ? 'bg-emerald-500 text-slate-900' : 'bg-slate-900 text-slate-400 hover:bg-slate-700'}`}
                >
                  {day}
                </button>
              ))}
            </div>
          )}

          {isWeekly && (
            <div className={`flex ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
              <button 
                onClick={handleCopyToAllDays}
                className={`text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <Copy size={16} />
                {language === 'ar' ? 'تطبيق هذا اليوم على كل الأسبوع' : 'Diesen Tag auf die ganze Woche anwenden'}
              </button>
            </div>
          )}

          <div className={`space-y-3 relative before:absolute before:inset-y-0 ${language === 'ar' ? 'before:right-6' : 'before:left-6'} before:w-0.5 before:bg-slate-700`}>
            {currentActivities.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                {language === 'ar' ? 'لا توجد نشاطات مضافة. ابدأ بإضافة نشاط!' : 'Keine Aktivitäten hinzugefügt. Beginne mit dem Hinzufügen einer Aktivität!'}
              </div>
            ) : (
              currentActivities.map((activity) => (
                <div key={activity.id} className={`flex items-center gap-4 relative z-10 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center text-emerald-400 shrink-0">
                    {getIcon(activity.type)}
                  </div>
                  <div className={`flex-1 bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 flex items-center justify-between group hover:border-slate-500 transition-colors ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`flex items-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <input
                        type="time"
                        value={activity.time}
                        onChange={(e) => handleTimeChange(activity.id, e.target.value)}
                        className={`bg-slate-800 text-white border border-slate-600 rounded-lg px-2 py-1 text-sm outline-none focus:border-emerald-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                      />
                      <span className="font-medium text-white">{activity.title}</span>
                    </div>
                    <button 
                      onClick={() => handleRemove(activity.id)}
                      className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="pt-4">
            {!showAddMenu ? (
              <button
                onClick={() => setShowAddMenu(true)}
                className={`w-full py-4 border-2 border-dashed border-slate-700 rounded-xl text-slate-400 hover:text-emerald-400 hover:border-emerald-400/50 transition-colors flex items-center justify-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <Plus size={20} />
                {language === 'ar' ? 'إضافة نشاط' : 'Aktivität hinzufügen'}
              </button>
            ) : (
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
                <div className={`flex justify-between items-center mb-4 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <h3 className="text-white font-medium">{language === 'ar' ? 'اختر نشاطاً' : 'Wähle eine Aktivität'}</h3>
                  <button onClick={() => setShowAddMenu(false)} className="text-slate-500 hover:text-white">
                    <X size={18} />
                  </button>
                </div>
                
                <div className={`grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  {ACTIVITY_PRESETS.map((preset, idx) => {
                    const Icon = preset.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAddPreset(preset)}
                        className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500/50 transition-colors text-slate-300 hover:text-emerald-400"
                      >
                        <Icon size={24} />
                        <span className="text-xs font-medium">{preset.title}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-slate-700 pt-4">
                  <h4 className={`text-sm text-slate-400 mb-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{language === 'ar' ? 'أو إضافة نشاط مخصص' : 'Oder benutzerdefinierte Aktivität hinzufügen'}</h4>
                  <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <input
                      type="time"
                      value={customTime}
                      onChange={e => setCustomTime(e.target.value)}
                      className={`bg-slate-800 text-white border border-slate-600 rounded-xl px-3 py-2 text-sm outline-none focus:border-emerald-500 w-24 shrink-0 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                    <input
                      type="text"
                      value={customTitle}
                      onChange={e => setCustomTitle(e.target.value)}
                      placeholder={language === 'ar' ? 'اسم النشاط...' : 'Aktivitätsname...'}
                      className={`flex-1 bg-slate-800 text-white border border-slate-600 rounded-xl px-3 py-2 text-sm outline-none focus:border-emerald-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                      onKeyDown={e => e.key === 'Enter' && handleAddCustom()}
                    />
                    <button
                      onClick={handleAddCustom}
                      disabled={!customTitle.trim()}
                      className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 text-slate-900 disabled:text-slate-500 rounded-xl px-4 flex items-center justify-center transition-colors"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-slate-700 bg-slate-800/80">
          <button
            onClick={() => onSave(activities)}
            className={`w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <Save size={20} /> {language === 'ar' ? 'حفظ البرنامج' : 'Programm speichern'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
