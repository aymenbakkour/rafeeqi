// components/PrayerTimesSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Clock, MapPin } from 'lucide-react';
import { CITIES } from '@/lib/cities';
import { useLanguage } from '@/contexts/LanguageContext';

interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export function PrayerTimesSection({ location }: { location?: string }) {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{ name: string, time: string, diff: number } | null>(null);
  const [showAdhan, setShowAdhan] = useState(false);
  const [currentPrayerName, setCurrentPrayerName] = useState('');
  const { language, t } = useLanguage();
  
  // Use location from profile, fallback to berlin
  const selectedCity = location || 'berlin';

  useEffect(() => {
    async function fetchPrayerTimes() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/prayer-times?city=${selectedCity}`);
        if (!response.ok) throw new Error('Failed to fetch prayer times');
        
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        
        setPrayerTimes(data.timings);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(language === 'ar' ? 'حدث خطأ أثناء جلب أوقات الصلاة من timesprayer.' : 'Fehler beim Abrufen der Gebetszeiten.');
        setLoading(false);
      }
    }

    fetchPrayerTimes();
  }, [selectedCity, language]);

  useEffect(() => {
    if (!prayerTimes) return;

    const prayerNamesAr: Record<string, string> = {
      Fajr: 'الفجر',
      Sunrise: 'الشروق',
      Dhuhr: 'الظهر',
      Asr: 'العصر',
      Maghrib: 'المغرب',
      Isha: 'العشاء'
    };

    const prayerNamesDe: Record<string, string> = {
      Fajr: 'Fadschr',
      Sunrise: 'Sonnenaufgang',
      Dhuhr: 'Dhuhr',
      Asr: 'Asr',
      Maghrib: 'Maghrib',
      Isha: 'Ischa'
    };

    const prayerNames = language === 'ar' ? prayerNamesAr : prayerNamesDe;

    const interval = setInterval(() => {
      const now = new Date();
      const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      let upcoming: { name: string, time: string, diff: number } | null = null;
      let minDiff = Infinity;

      const prayers = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
      
      for (const prayer of prayers) {
        const timeStr = prayerTimes[prayer as keyof PrayerTimes];
        if (!timeStr) continue;

        // Check for Adhan
        if (timeStr === currentTimeStr && now.getSeconds() === 0) {
          setCurrentPrayerName(prayerNames[prayer]);
          setShowAdhan(true);
          setTimeout(() => setShowAdhan(false), 60000); // Show for 1 minute
        }

        // Calculate next prayer
        const [hours, minutes] = timeStr.split(':').map(Number);
        const prayerDate = new Date(now);
        prayerDate.setHours(hours, minutes, 0, 0);
        
        let diff = prayerDate.getTime() - now.getTime();
        
        // If prayer has passed today, consider it for tomorrow
        if (diff < 0) {
          prayerDate.setDate(prayerDate.getDate() + 1);
          diff = prayerDate.getTime() - now.getTime();
        }

        if (diff > 0 && diff < minDiff) {
          minDiff = diff;
          upcoming = { name: prayerNames[prayer], time: timeStr, diff };
        }
      }

      setNextPrayer(upcoming);
    }, 1000);

    return () => clearInterval(interval);
  }, [prayerTimes]);

  if (loading && !prayerTimes) {
    return (
      <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 animate-pulse">
        <div className="h-6 bg-slate-800 rounded w-1/3 mb-4"></div>
        <div className="flex justify-between">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-12 w-12 bg-slate-800 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  const formatCountdown = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const selectedCityLabel = language === 'ar' 
    ? CITIES.find(c => c.value === selectedCity)?.label || selectedCity
    : CITIES.find(c => c.value === selectedCity)?.labelDe || selectedCity;

  const prayerNamesAr: Record<string, string> = {
    Fajr: 'الفجر',
    Sunrise: 'الشروق',
    Dhuhr: 'الظهر',
    Asr: 'العصر',
    Maghrib: 'المغرب',
    Isha: 'العشاء'
  };

  const prayerNamesDe: Record<string, string> = {
    Fajr: 'Fadschr',
    Sunrise: 'Sonnenaufgang',
    Dhuhr: 'Dhuhr',
    Asr: 'Asr',
    Maghrib: 'Maghrib',
    Isha: 'Ischa'
  };

  const prayerNames = language === 'ar' ? prayerNamesAr : prayerNamesDe;

  return (
    <>
      <div className={`bg-gradient-to-br from-emerald-900/40 to-teal-900/20 rounded-3xl p-6 border border-emerald-800/50 relative overflow-hidden ${language === 'ar' ? 'text-right' : 'text-left'}`}>
        {/* Decorative background elements */}
        <div className={`absolute top-0 ${language === 'ar' ? 'right-0 -mr-10' : 'left-0 -ml-10'} w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mt-10`}></div>
        <div className={`absolute bottom-0 ${language === 'ar' ? 'left-0 -ml-10' : 'right-0 -mr-10'} w-24 h-24 bg-teal-500/10 rounded-full blur-2xl -mb-10`}></div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 relative z-10 gap-4">
          <div className="flex items-center gap-3">
            <Moon className="text-emerald-400" size={24} />
            <h2 className="text-xl font-bold text-white">{t('prayerTimes.title')}</h2>
          </div>
          
          {nextPrayer && (
            <div className="bg-emerald-500/20 px-3 py-1.5 rounded-xl border border-emerald-500/30 flex items-center gap-2">
              <Clock size={16} className="text-emerald-400" />
              <span className="text-sm font-medium text-emerald-100">
                {language === 'ar' ? `باقي لـ ${nextPrayer.name}: ` : `Verbleibend bis ${nextPrayer.name}: `}
                <span className="font-mono">{formatCountdown(nextPrayer.diff)}</span>
              </span>
            </div>
          )}
        </div>

        {error ? (
          <div className="bg-rose-900/20 rounded-2xl p-4 border border-rose-800/50 flex items-center gap-3 text-rose-400 relative z-10">
            <MapPin size={20} />
            <p className="text-sm">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-5 gap-2 relative z-10">
            {['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map((prayer) => {
              const isNext = nextPrayer?.name === prayerNames[prayer];
              return (
                <div 
                  key={prayer} 
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
                    isNext 
                      ? 'bg-emerald-500/20 border-emerald-400/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                      : 'bg-slate-900/50 border-slate-700/50'
                  }`}
                >
                  <span className={`text-xs mb-1 ${isNext ? 'text-emerald-300 font-bold' : 'text-slate-400'}`}>
                    {prayerNames[prayer]}
                  </span>
                  <span className={`text-sm font-mono ${isNext ? 'text-white font-bold' : 'text-slate-300'}`}>
                    {prayerTimes?.[prayer as keyof PrayerTimes] || '--:--'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Adhan Animation Modal */}
      <AnimatePresence>
        {showAdhan && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-950/90 backdrop-blur-md"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {/* Islamic geometric patterns or stars could go here */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-amber-200 rounded-full"
                  initial={{ 
                    x: Math.random() * window.innerWidth, 
                    y: Math.random() * window.innerHeight,
                    opacity: 0,
                    scale: 0
                  }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{ 
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}
            </div>

            <motion.div 
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="relative z-10 text-center flex flex-col items-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="w-48 h-48 mb-8 relative"
              >
                {/* Simple Crescent Moon SVG */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-amber-400 drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]">
                  <path fill="currentColor" d="M50 5A45 45 0 1 0 95 50 35 35 0 1 1 50 5z" />
                </svg>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-5xl font-bold text-white mb-4 drop-shadow-lg"
              >
                {language === 'ar' ? 'حان الآن موعد أذان' : 'Es ist Zeit für den Adhan'}
              </motion.h1>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-7xl font-black text-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]"
              >
                {currentPrayerName}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-8 text-slate-300 text-xl"
              >
                {language === 'ar' ? `حسب التوقيت المحلي لمدينة ${selectedCityLabel}` : `Nach Ortszeit in ${selectedCityLabel}`}
              </motion.p>
              
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                onClick={() => setShowAdhan(false)}
                className="mt-12 px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full border border-slate-700 transition-colors"
              >
                إغلاق
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

