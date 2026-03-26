// components/WorkStatusSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { Briefcase, Clock, CheckCircle2 } from 'lucide-react';
import { WorkSchedule, ShiftType } from './WorkScheduleModal';
import { useLanguage } from '@/contexts/LanguageContext';

export function WorkStatusSection({ schedule }: { schedule: WorkSchedule | null }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { language, t } = useLanguage();
  const [status, setStatus] = useState<'working' | 'off' | 'finished' | 'not_started'>('off');
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [currentShift, setCurrentShift] = useState<ShiftType>('off');

  useEffect(() => {
    if (!schedule) return;

    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const shift = schedule.monthlyPlan[dateStr] || 'off';
      const dailyStatus = schedule.dailyStatus[dateStr];

      setCurrentShift(shift);

      if (shift === 'off' || dailyStatus === 'off' || dailyStatus === 'sick') {
        setStatus('off');
        return;
      }

      if (dailyStatus === 'attended') {
        const times = schedule.shiftTimes[shift as 'morning' | 'middle' | 'evening'];
        if (!times) return;

        const [startH, startM] = times.start.split(':').map(Number);
        const [endH, endM] = times.end.split(':').map(Number);

        const start = new Date(now);
        start.setHours(startH, startM, 0, 0);

        const end = new Date(now);
        end.setHours(endH, endM, 0, 0);

        // Handle overnight shifts (e.g., 00:00 to 08:00)
        if (end < start) {
          end.setDate(end.getDate() + 1);
        }

        if (now < start) {
          setStatus('not_started');
          setTimeLeft(start.getTime() - now.getTime());
        } else if (now >= start && now <= end) {
          setStatus('working');
          setTimeLeft(end.getTime() - now.getTime());
        } else {
          setStatus('finished');
        }
      } else {
        // Not checked in yet
        setStatus('off');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [schedule]);

  if (!schedule || status === 'off') return null;

  const formatCountdown = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const shiftName = {
    morning: language === 'ar' ? 'الصباحية' : 'Frühschicht',
    middle: language === 'ar' ? 'المتوسطة' : 'Mittelschicht',
    evening: language === 'ar' ? 'المسائية' : 'Spätschicht',
    off: language === 'ar' ? 'عطلة' : 'Frei'
  }[currentShift];

  if (status === 'finished') {
    return (
      <div className={`bg-gradient-to-br from-blue-900/40 to-indigo-900/20 rounded-3xl p-6 border border-blue-800/50 flex items-center gap-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
        <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center shrink-0">
          <CheckCircle2 className="text-blue-400" size={24} />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg">{language === 'ar' ? 'انتهى العمل اليوم' : 'Arbeit für heute beendet'}</h3>
          <p className="text-slate-400 text-sm">
            {language === 'ar' ? `لقد أكملت ورديتك ${shiftName} بنجاح. استرح الآن!` : `Du hast deine ${shiftName} erfolgreich beendet. Ruh dich jetzt aus!`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br from-blue-900/40 to-indigo-900/20 rounded-3xl p-6 border border-blue-800/50 relative overflow-hidden ${language === 'ar' ? 'text-right' : 'text-left'}`}>
      <div className={`absolute top-0 ${language === 'ar' ? 'right-0 -mr-10' : 'left-0 -ml-10'} w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mt-10`}></div>
      
      <div className="flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center shrink-0">
            <Briefcase className="text-blue-400" size={24} />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              {status === 'working' 
                ? (language === 'ar' ? 'أنت في العمل الآن' : 'Du bist jetzt bei der Arbeit') 
                : (language === 'ar' ? 'الوردية تبدأ قريباً' : 'Schicht beginnt bald')}
              {status === 'working' && (
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </span>
              )}
            </h3>
            <p className="text-slate-400 text-sm">{language === 'ar' ? 'الوردية' : 'Schicht'}: {shiftName}</p>
          </div>
        </div>

        <div className={language === 'ar' ? 'text-left' : 'text-right'}>
          <p className={`text-xs text-slate-400 mb-1 flex items-center gap-1 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
            <Clock size={12} />
            {status === 'working' 
              ? (language === 'ar' ? 'الوقت المتبقي لانتهاء الدوام' : 'Verbleibende Arbeitszeit') 
              : (language === 'ar' ? 'الوقت المتبقي لبدء الدوام' : 'Zeit bis Schichtbeginn')}
          </p>
          <div className="text-2xl font-mono font-bold text-white tracking-wider">
            {formatCountdown(timeLeft)}
          </div>
        </div>
      </div>
      
      {status === 'working' && (
        <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden relative z-10">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000"
            style={{ 
              width: (() => {
                const times = schedule.shiftTimes[currentShift as 'morning' | 'middle' | 'evening'];
                if (!times) return '0%';
                
                const today = new Date();
                const [startH, startM] = times.start.split(':').map(Number);
                const [endH, endM] = times.end.split(':').map(Number);
                
                const start = new Date(today);
                start.setHours(startH, startM, 0, 0);
                
                const end = new Date(today);
                end.setHours(endH, endM, 0, 0);
                if (end < start) end.setDate(end.getDate() + 1);
                
                const total = end.getTime() - start.getTime();
                const elapsed = currentTime.getTime() - start.getTime();
                
                return `${Math.min(100, Math.max(0, (elapsed / total) * 100))}%`;
              })()
            }}
          ></div>
        </div>
      )}
    </div>
  );
}
