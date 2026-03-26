// components/ProfileModal.tsx
'use client';

import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { X, Camera, Save, Globe } from 'lucide-react';
import { UserProfile } from './Onboarding';
import { CITIES } from '@/lib/cities';
import { useLanguage } from '@/contexts/LanguageContext';

export const INTEREST_OPTIONS_AR = [
  'الرياضة', 'القراءة', 'البرمجة', 'الفنون', 'التصوير', 
  'السفر', 'الطبخ', 'الموسيقى', 'التطوير الشخصي', 'العمل التطوعي'
];

export const INTEREST_OPTIONS_DE = [
  'Sport', 'Lesen', 'Programmieren', 'Kunst', 'Fotografie',
  'Reisen', 'Kochen', 'Musik', 'Persönlichkeitsentwicklung', 'Ehrenamt'
];

export function ProfileModal({ profile, onSave, onClose }: { profile: UserProfile, onSave: (p: UserProfile) => void, onClose: () => void }) {
  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { language, setLanguage, t } = useLanguage();

  const currentInterests = language === 'ar' ? INTEREST_OPTIONS_AR : INTEREST_OPTIONS_DE;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedProfile({ ...editedProfile, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleInterest = (interest: string) => {
    const current = editedProfile.interests || [];
    if (current.includes(interest)) {
      setEditedProfile({ ...editedProfile, interests: current.filter(i => i !== interest) });
    } else if (current.length < 5) {
      setEditedProfile({ ...editedProfile, interests: [...current, interest] });
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-700 max-h-[90vh] flex flex-col"
      >
        <div className="flex justify-between items-center p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">{t('profile.title')}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-24 h-24 rounded-full bg-slate-700 border-2 border-slate-600 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-400 transition-colors overflow-hidden relative group"
            >
              {editedProfile.avatar ? (
                <>
                  <Image src={editedProfile.avatar} alt="Avatar" fill className="object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <Camera className="text-white" size={20} />
                  </div>
                </>
              ) : (
                <Camera className="text-slate-400 group-hover:text-emerald-400 transition-colors" size={28} />
              )}
            </div>
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
          </div>

          <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <Globe className="text-emerald-400" size={20} />
              <label className="block text-sm font-medium text-slate-300">{t('profile.language')}</label>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setLanguage('ar')}
                className={`flex-1 py-2 rounded-xl border text-sm transition-colors ${language === 'ar' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-slate-500'}`}
              >
                {t('profile.lang.ar')}
              </button>
              <button
                onClick={() => setLanguage('de')}
                className={`flex-1 py-2 rounded-xl border text-sm transition-colors ${language === 'de' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-slate-500'}`}
              >
                {t('profile.lang.de')}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">{t('profile.name')}</label>
            <input
              type="text"
              value={editedProfile.name}
              onChange={e => setEditedProfile({ ...editedProfile, name: e.target.value })}
              className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">{t('profile.gender')}</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditedProfile({ ...editedProfile, gender: 'male' })}
                  className={`flex-1 py-2 rounded-xl border text-sm transition-colors ${editedProfile.gender === 'male' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-600 text-slate-300 hover:border-slate-500'}`}
                >
                  {t('profile.male')}
                </button>
                <button
                  onClick={() => setEditedProfile({ ...editedProfile, gender: 'female' })}
                  className={`flex-1 py-2 rounded-xl border text-sm transition-colors ${editedProfile.gender === 'female' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-600 text-slate-300 hover:border-slate-500'}`}
                >
                  {t('profile.female')}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">{t('profile.birthDate')}</label>
              <input
                type="date"
                value={editedProfile.birthDate || ''}
                onChange={e => setEditedProfile({ ...editedProfile, birthDate: e.target.value })}
                className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">{t('profile.location')}</label>
            <div className="relative">
              <select
                value={editedProfile.location || ''}
                onChange={e => setEditedProfile({ ...editedProfile, location: e.target.value })}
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

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">{t('profile.interests')}</label>
            <div className="flex flex-wrap gap-2">
              {currentInterests.map((interest, index) => {
                // Map the localized interest back to the Arabic one for storage, or just store the Arabic one.
                // Actually, let's just use the Arabic one for storage to keep it consistent.
                const storageInterest = INTEREST_OPTIONS_AR[index];
                const isSelected = editedProfile.interests?.includes(storageInterest);
                return (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(storageInterest)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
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
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">{t('profile.mainGoal')}</label>
            <textarea
              value={editedProfile.mainGoal}
              onChange={e => setEditedProfile({ ...editedProfile, mainGoal: e.target.value })}
              className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none min-h-[80px] resize-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">{t('profile.learningTopic')}</label>
            <input
              type="text"
              value={editedProfile.learningTopic || ''}
              onChange={e => setEditedProfile({ ...editedProfile, learningTopic: e.target.value })}
              className={`w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none ${language === 'ar' ? 'text-right' : 'text-left'}`}
            />
          </div>
        </div>

        <div className="p-6 border-t border-slate-700 bg-slate-800/50">
          <button
            onClick={() => onSave(editedProfile)}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Save size={20} /> {t('profile.save')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
