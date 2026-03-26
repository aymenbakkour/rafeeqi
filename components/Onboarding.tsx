// components/Onboarding.tsx
'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { User, Camera, Star, Target, CheckCircle2 } from 'lucide-react';
import { CITIES } from '@/lib/cities';
import { useLanguage } from '@/contexts/LanguageContext';
import { INTEREST_OPTIONS_AR, INTEREST_OPTIONS_DE } from '@/components/ProfileModal';

export type UserProfile = {
  name: string;
  avatar: string | null;
  interests: string[];
  mainGoal: string;
  learningTopic?: string;
  gender?: 'male' | 'female';
  birthDate?: string;
  location?: string;
  isSetupComplete: boolean;
};

export function Onboarding({ onComplete }: { onComplete: (profile: UserProfile) => void }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    interests: [],
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { language, t } = useLanguage();

  const currentInterests = language === 'ar' ? INTEREST_OPTIONS_AR : INTEREST_OPTIONS_DE;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleInterest = (interest: string) => {
    const current = profile.interests || [];
    if (current.includes(interest)) {
      setProfile({ ...profile, interests: current.filter(i => i !== interest) });
    } else if (current.length < 3) {
      setProfile({ ...profile, interests: [...current, interest] });
    }
  };

  const nextStep = () => {
    if (step === 0 && !profile.name) return;
    if (step === 1 && (!profile.gender || !profile.birthDate || !profile.location)) return;
    if (step === 3 && (!profile.interests || profile.interests.length === 0)) return;
    
    if (step < 5) {
      setStep(s => s + 1);
    } else {
      onComplete({
        name: profile.name || 'مستخدم',
        avatar: profile.avatar || null,
        interests: profile.interests || [],
        mainGoal: profile.mainGoal || '',
        learningTopic: profile.learningTopic || '',
        gender: profile.gender,
        birthDate: profile.birthDate,
        location: profile.location || '',
        isSetupComplete: true,
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950 z-[200] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-700 p-8"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-emerald-400">{t('onboarding.welcome')}</h2>
          <div className="text-slate-500 text-sm">{step + 1} / 6</div>
        </div>

        <div className="min-h-[250px] relative">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-4">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-emerald-400 mb-2">
                  <User size={32} />
                </div>
                <h3 className="text-xl font-medium text-white">{t('onboarding.step1.title')}</h3>
                <p className="text-slate-400 text-sm">{t('onboarding.step1.desc')}</p>
                <input
                  type="text"
                  value={profile.name || ''}
                  onChange={e => setProfile({ ...profile, name: e.target.value })}
                  placeholder={t('onboarding.step1.placeholder')}
                  className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
                  autoFocus
                  onKeyDown={e => e.key === 'Enter' && profile.name && nextStep()}
                />
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-4">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-emerald-400 mb-2">
                  <User size={32} />
                </div>
                <h3 className="text-xl font-medium text-white">{t('onboarding.step2.title')}</h3>
                <p className="text-slate-400 text-sm">{t('onboarding.step2.desc')}</p>
                
                <div className="space-y-4 mt-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">{language === 'ar' ? 'الجنس' : 'Geschlecht'}</label>
                    <div className="flex gap-4">
                      <button
                        onClick={() => setProfile({ ...profile, gender: 'male' })}
                        className={`flex-1 py-3 rounded-xl border transition-colors ${profile.gender === 'male' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-600 text-slate-300 hover:border-slate-500'}`}
                      >
                        {language === 'ar' ? 'ذكر' : 'Männlich'}
                      </button>
                      <button
                        onClick={() => setProfile({ ...profile, gender: 'female' })}
                        className={`flex-1 py-3 rounded-xl border transition-colors ${profile.gender === 'female' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-600 text-slate-300 hover:border-slate-500'}`}
                      >
                        {language === 'ar' ? 'أنثى' : 'Weiblich'}
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">{language === 'ar' ? 'تاريخ الميلاد' : 'Geburtsdatum'}</label>
                    <input
                      type="date"
                      value={profile.birthDate || ''}
                      onChange={e => setProfile({ ...profile, birthDate: e.target.value })}
                      className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">{language === 'ar' ? 'المدينة / الدولة' : 'Stadt / Land'}</label>
                    <div className="relative">
                      <select
                        value={profile.location || ''}
                        onChange={e => setProfile({ ...profile, location: e.target.value })}
                        className={`w-full appearance-none bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none cursor-pointer ${language === 'ar' ? 'text-right' : 'text-left'}`}
                      >
                        <option value="" disabled>{language === 'ar' ? 'اختر مدينتك' : 'Wähle deine Stadt'}</option>
                        {CITIES.map(city => (
                          <option key={city.value} value={city.value}>{language === 'ar' ? city.label : city.labelDe}</option>
                        ))}
                      </select>
                      <div className={`absolute ${language === 'ar' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 pointer-events-none text-slate-400`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col items-center gap-4 text-center">
                <h3 className="text-xl font-medium text-white">{t('onboarding.step3.title')}</h3>
                <p className="text-slate-400 text-sm mb-4">{t('onboarding.step3.desc')}</p>
                
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-32 h-32 rounded-full bg-slate-700 border-2 border-dashed border-slate-500 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-400 transition-colors overflow-hidden relative group"
                >
                  {profile.avatar ? (
                    <>
                      <Image src={profile.avatar} alt="Avatar" fill className="object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <Camera className="text-white" size={24} />
                      </div>
                    </>
                  ) : (
                    <Camera className="text-slate-400 group-hover:text-emerald-400 transition-colors" size={32} />
                  )}
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-4">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-amber-400 mb-2">
                  <Star size={32} />
                </div>
                <h3 className="text-xl font-medium text-white">{t('onboarding.step4.title')}</h3>
                <p className="text-slate-400 text-sm">{t('onboarding.step4.desc')}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {currentInterests.map((interest, index) => {
                    const storageInterest = INTEREST_OPTIONS_AR[index];
                    const isSelected = profile.interests?.includes(storageInterest);
                    return (
                      <button
                        key={interest}
                        onClick={() => toggleInterest(storageInterest)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          isSelected 
                            ? 'bg-emerald-500 text-slate-900' 
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-4">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-emerald-400 mb-2">
                  <Target size={32} />
                </div>
                <h3 className="text-xl font-medium text-white">{t('onboarding.step5.title')}</h3>
                <p className="text-slate-400 text-sm">{t('onboarding.step5.desc')}</p>
                <textarea
                  value={profile.mainGoal || ''}
                  onChange={e => setProfile({ ...profile, mainGoal: e.target.value })}
                  placeholder={t('onboarding.step5.placeholder')}
                  className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none min-h-[100px] resize-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
                />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div key="step5" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-4">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-amber-400 mb-2">
                  <Star size={32} />
                </div>
                <h3 className="text-xl font-medium text-white">{t('onboarding.step6.title')}</h3>
                <p className="text-slate-400 text-sm">{t('onboarding.step6.desc')}</p>
                <input
                  type="text"
                  value={profile.learningTopic || ''}
                  onChange={e => setProfile({ ...profile, learningTopic: e.target.value })}
                  placeholder={t('onboarding.step6.placeholder')}
                  className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
                  autoFocus
                  onKeyDown={e => e.key === 'Enter' && nextStep()}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            className={`px-4 py-2 text-slate-400 hover:text-white transition-colors ${step === 0 ? 'invisible' : ''}`}
          >
            {language === 'ar' ? 'السابق' : 'Zurück'}
          </button>
          
          <button
            onClick={nextStep}
            disabled={(step === 0 && !profile.name) || (step === 1 && (!profile.gender || !profile.birthDate || !profile.location)) || (step === 3 && (!profile.interests || profile.interests.length === 0))}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:text-slate-500 text-slate-950 font-bold py-2 px-8 rounded-xl transition-colors flex items-center gap-2"
          >
            {step === 5 ? (
              <>{t('onboarding.start')} <CheckCircle2 size={18} /></>
            ) : (
              t('onboarding.next')
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
