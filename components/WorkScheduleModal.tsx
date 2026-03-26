// components/WorkScheduleModal.tsx
'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Briefcase, Calendar as CalendarIcon, Clock, Save } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export type ShiftType = 'morning' | 'middle' | 'evening' | 'off';

export interface WorkSchedule {
  shiftTimes: {
    morning: { start: string, end: string },
    middle: { start: string, end: string },
    evening: { start: string, end: string }
  };
  monthlyPlan: Record<string, ShiftType>;
  dailyStatus: Record<string, 'attended' | 'sick' | 'off'>;
}

const DEFAULT_SCHEDULE: WorkSchedule = {
  shiftTimes: {
    morning: { start: '08:00', end: '16:00' },
    middle: { start: '16:00', end: '00:00' },
    evening: { start: '00:00', end: '08:00' }
  },
  monthlyPlan: {},
  dailyStatus: {}
};

export function WorkScheduleModal({ 
  initialSchedule, 
  onSave, 
  onClose 
}: { 
  initialSchedule: WorkSchedule | null, 
  onSave: (schedule: WorkSchedule) => void, 
  onClose: () => void 
}) {
  const { language } = useLanguage();
  const [schedule, setSchedule] = useState<WorkSchedule>(initialSchedule || DEFAULT_SCHEDULE);
  const [activeTab, setActiveTab] = useState<'times' | 'plan'>('times');
  
  // For the monthly plan, let's show the current month
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleTimeChange = (shift: 'morning' | 'middle' | 'evening', type: 'start' | 'end', value: string) => {
    setSchedule(prev => ({
      ...prev,
      shiftTimes: {
        ...prev.shiftTimes,
        [shift]: {
          ...prev.shiftTimes[shift],
          [type]: value
        }
      }
    }));
  };

  const handlePlanChange = (day: number, shift: ShiftType) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSchedule(prev => ({
      ...prev,
      monthlyPlan: {
        ...prev.monthlyPlan,
        [dateStr]: shift
      }
    }));
  };

  const getShiftForDay = (day: number): ShiftType => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return schedule.monthlyPlan[dateStr] || 'off';
  };

  return (
    <div className={`fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-700 flex flex-col max-h-[90vh]"
      >
        <div className={`p-6 border-b border-slate-700 flex justify-between items-center bg-slate-900/50 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
          <h2 className={`text-xl font-bold text-white flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <Briefcase className="text-blue-400" size={24} />
            {language === 'ar' ? 'إعدادات خطة العمل' : 'Arbeitsplaneinstellungen'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className={`flex border-b border-slate-700 bg-slate-900/30 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
          <button
            onClick={() => setActiveTab('times')}
            className={`flex-1 py-4 font-medium text-sm transition-colors flex items-center justify-center gap-2 ${activeTab === 'times' ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-400/5' : 'text-slate-400 hover:text-slate-200'} ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <Clock size={18} />
            {language === 'ar' ? 'أوقات الورديات' : 'Schichtzeiten'}
          </button>
          <button
            onClick={() => setActiveTab('plan')}
            className={`flex-1 py-4 font-medium text-sm transition-colors flex items-center justify-center gap-2 ${activeTab === 'plan' ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-400/5' : 'text-slate-400 hover:text-slate-200'} ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <CalendarIcon size={18} />
            {language === 'ar' ? 'خطة الشهر' : 'Monatsplan'}
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'times' && (
            <div className="space-y-6">
              <p className="text-slate-400 text-sm mb-4">{language === 'ar' ? 'قم بتحديد أوقات بداية ونهاية كل وردية عمل.' : 'Lege die Start- und Endzeiten für jede Schicht fest.'}</p>
              
              {/* Morning Shift */}
              <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700">
                <h3 className={`text-white font-bold mb-4 flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  {language === 'ar' ? 'الوردية الصباحية' : 'Frühschicht'}
                </h3>
                <div className={`grid grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">{language === 'ar' ? 'وقت البدء' : 'Startzeit'}</label>
                    <input 
                      type="time" 
                      value={schedule.shiftTimes.morning.start}
                      onChange={e => handleTimeChange('morning', 'start', e.target.value)}
                      className={`w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">{language === 'ar' ? 'وقت الانتهاء' : 'Endzeit'}</label>
                    <input 
                      type="time" 
                      value={schedule.shiftTimes.morning.end}
                      onChange={e => handleTimeChange('morning', 'end', e.target.value)}
                      className={`w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                </div>
              </div>

              {/* Middle Shift */}
              <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700">
                <h3 className={`text-white font-bold mb-4 flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                  {language === 'ar' ? 'الوردية المتوسطة' : 'Mittelschicht'}
                </h3>
                <div className={`grid grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">{language === 'ar' ? 'وقت البدء' : 'Startzeit'}</label>
                    <input 
                      type="time" 
                      value={schedule.shiftTimes.middle.start}
                      onChange={e => handleTimeChange('middle', 'start', e.target.value)}
                      className={`w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">{language === 'ar' ? 'وقت الانتهاء' : 'Endzeit'}</label>
                    <input 
                      type="time" 
                      value={schedule.shiftTimes.middle.end}
                      onChange={e => handleTimeChange('middle', 'end', e.target.value)}
                      className={`w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                </div>
              </div>

              {/* Evening Shift */}
              <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700">
                <h3 className={`text-white font-bold mb-4 flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="w-3 h-3 rounded-full bg-indigo-400"></div>
                  {language === 'ar' ? 'الوردية المسائية' : 'Spätschicht'}
                </h3>
                <div className={`grid grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">{language === 'ar' ? 'وقت البدء' : 'Startzeit'}</label>
                    <input 
                      type="time" 
                      value={schedule.shiftTimes.evening.start}
                      onChange={e => handleTimeChange('evening', 'start', e.target.value)}
                      className={`w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">{language === 'ar' ? 'وقت الانتهاء' : 'Endzeit'}</label>
                    <input 
                      type="time" 
                      value={schedule.shiftTimes.evening.end}
                      onChange={e => handleTimeChange('evening', 'end', e.target.value)}
                      className={`w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'plan' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-white font-bold text-lg">
                  خطة شهر {today.toLocaleString('ar-EG', { month: 'long' })} {currentYear}
                </h3>
                <div className="flex gap-2 text-xs">
                  <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-400"></div> صباحية</div>
                  <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-400"></div> متوسطة</div>
                  <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-400"></div> مسائية</div>
                  <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-slate-600"></div> عطلة</div>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs text-slate-400">
                <div>الأحد</div><div>الإثنين</div><div>الثلاثاء</div><div>الأربعاء</div><div>الخميس</div><div>الجمعة</div><div>السبت</div>
              </div>
              
              <div className="grid grid-cols-7 gap-2">
                {/* Empty cells for days before the 1st of the month */}
                {Array.from({ length: new Date(currentYear, currentMonth, 1).getDay() }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square rounded-xl bg-slate-800/30 border border-slate-800"></div>
                ))}
                
                {days.map(day => {
                  const shift = getShiftForDay(day);
                  const isToday = day === today.getDate();
                  
                  let bgColor = 'bg-slate-800';
                  let borderColor = 'border-slate-700';
                  
                  if (shift === 'morning') { bgColor = 'bg-amber-500/20'; borderColor = 'border-amber-500/50'; }
                  else if (shift === 'middle') { bgColor = 'bg-orange-500/20'; borderColor = 'border-orange-500/50'; }
                  else if (shift === 'evening') { bgColor = 'bg-indigo-500/20'; borderColor = 'border-indigo-500/50'; }
                  
                  if (isToday) {
                    borderColor = 'border-white';
                  }

                  return (
                    <button
                      key={day}
                      onClick={() => {
                        const nextShift: Record<ShiftType, ShiftType> = {
                          'off': 'morning',
                          'morning': 'middle',
                          'middle': 'evening',
                          'evening': 'off'
                        };
                        handlePlanChange(day, nextShift[shift]);
                      }}
                      className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-1 border ${bgColor} ${borderColor} hover:bg-slate-700 transition-colors`}
                    >
                      <span className={`text-sm font-bold ${isToday ? 'text-white' : 'text-slate-300'}`}>{day}</span>
                      {shift !== 'off' && (
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          shift === 'morning' ? 'bg-amber-400' : 
                          shift === 'middle' ? 'bg-orange-400' : 'bg-indigo-400'
                        }`}></div>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-4 text-center">اضغط على اليوم لتغيير الوردية</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-700 bg-slate-900/50">
          <button
            onClick={() => onSave(schedule)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Save size={20} />
            حفظ الإعدادات
          </button>
        </div>
      </motion.div>
    </div>
  );
}
