// components/DailyInfoSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Cloud, Sun, CloudRain, Calendar, MapPin } from 'lucide-react';
import { UserProfile } from './Onboarding';
import { CITIES } from '@/lib/cities';
import { useLanguage } from '@/contexts/LanguageContext';

export function DailyInfoSection({ profile }: { profile: UserProfile | null }) {
  const [weather, setWeather] = useState<{ temp: number; desc: string; icon: any } | null>(null);
  const [time, setTime] = useState(new Date());
  const { language, t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Find the city in our list based on profile location, or default to Riyadh
        const cityValue = profile?.location || 'riyadh';
        const cityData = CITIES.find(c => c.value === cityValue) || CITIES.find(c => c.value === 'riyadh')!;
        
        const lat = cityData.lat;
        const lon = cityData.lon;
        
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`);
        const data = await res.json();
        
        const temp = Math.round(data.current.temperature_2m);
        const code = data.current.weather_code;
        
        let desc = language === 'ar' ? 'مشمس' : 'Sonnig';
        let icon = Sun;
        
        if (code >= 1 && code <= 3) { desc = language === 'ar' ? 'غائم جزئياً' : 'Leicht bewölkt'; icon = Cloud; }
        else if (code >= 51 && code <= 67) { desc = language === 'ar' ? 'ممطر' : 'Regnerisch'; icon = CloudRain; }
        else if (code >= 71 && code <= 77) { desc = language === 'ar' ? 'مثلج' : 'Schnee'; icon = Cloud; }
        
        setWeather({ temp, desc, icon });
      } catch (err) {
        console.error("Failed to fetch weather", err);
      }
    };

    fetchWeather();
  }, [profile?.location, language]);

  const locale = language === 'ar' ? 'ar-EG' : 'de-DE';
  const gregorianDate = time.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const hijriDate = time.toLocaleDateString('ar-SA-u-ca-islamic', { year: 'numeric', month: 'long', day: 'numeric' });
  const timeString = time.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });

  const locationLabel = profile?.location 
    ? (language === 'ar' ? CITIES.find(c => c.value === profile.location)?.label : CITIES.find(c => c.value === profile.location)?.labelDe) || profile.location
    : (language === 'ar' ? 'الرياض، السعودية' : 'Riad, Saudi-Arabien');

  return (
    <section className="mb-12">
      <div className="grid grid-cols-1 gap-4">
        
        {/* Date & Weather Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-gradient-to-br from-emerald-900/40 to-slate-800 border border-emerald-500/20 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}
        >
          <div>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <Calendar size={18} />
                <span className="font-medium text-sm">{t('dailyInfo.today')}</span>
              </div>
            </div>
            <h3 className="text-white font-bold text-lg mb-1">{gregorianDate}</h3>
            <p className="text-slate-300 text-sm mb-2">{hijriDate}</p>
            <div className="flex items-center gap-1 text-slate-400 text-sm">
              <MapPin size={14} />
              <span>{locationLabel}</span>
            </div>
          </div>
          
          <div className={`flex items-center gap-6 w-full md:w-auto border-t md:border-t-0 ${language === 'ar' ? 'md:border-r md:pr-6' : 'md:border-l md:pl-6'} border-slate-700/50 pt-4 md:pt-0`}>
            <div className="text-emerald-400 font-mono text-3xl font-bold">
              {timeString}
            </div>
            {weather && (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-amber-400">
                  <weather.icon size={24} />
                </div>
                <div>
                  <div className="text-white font-bold text-2xl">{weather.temp}°C</div>
                  <div className="text-slate-400 text-sm">{weather.desc}</div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
