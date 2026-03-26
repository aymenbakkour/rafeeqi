// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'motion/react';

import { AddGoalWizard, GoalData } from '@/components/AddGoalWizard';
import { GoalCard } from '@/components/GoalCard';
import { MemorySlideshow } from '@/components/MemorySlideshow';
import { AdPopup } from '@/components/AdPopup';
import { Onboarding, UserProfile } from '@/components/Onboarding';
import { ProfileModal, INTEREST_OPTIONS_AR, INTEREST_OPTIONS_DE } from '@/components/ProfileModal';
import { CITIES } from '@/lib/cities';
import { AddTopicModal, TopicData } from '@/components/AddTopicModal';
import { TopicCard } from '@/components/TopicCard';
import { TopicDetailsModal } from '@/components/TopicDetailsModal';
import { RoutineBuilderModal, RoutineActivity } from '@/components/RoutineBuilderModal';
import { RoutineSection } from '@/components/RoutineSection';
import { HealthAdviceSection } from '@/components/HealthAdviceSection';
import Image from 'next/image';
import { DailyInfoSection } from '@/components/DailyInfoSection';
import { StatsSection } from '@/components/StatsSection';
import { DailyTipsSection } from '@/components/DailyTipsSection';
import { ScienceSection } from '@/components/ScienceSection';
import { WorkScheduleModal, WorkSchedule, ShiftType } from '@/components/WorkScheduleModal';
import { DailyCheckInModal } from '@/components/DailyCheckInModal';
import { WorkStatusSection } from '@/components/WorkStatusSection';
import { PrayerTimesSection } from '@/components/PrayerTimesSection';
import { BookOpen, Calendar, Home, Plus, Trophy, Target, UserCircle, BarChart3, Settings, Microscope, MapPin, Star, Briefcase } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Dashboard() {
  const { t, language } = useLanguage();
  const MOTIVATIONAL_PHRASES = language === 'ar' 
    ? ["أنت بطل!", "إنجاز عظيم!", "فخورون بك!"]
    : ["Du bist ein Held!", "Tolle Leistung!", "Wir sind stolz auf dich!"];

  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const [profile, setProfile] = useState<UserProfile | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('userProfile');
      if (saved) return JSON.parse(saved);
    }
    return null;
  });
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  const [goals, setGoals] = useState<GoalData[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('userGoals');
      if (saved) return JSON.parse(saved);
    }
    return [];
  });
  const [topics, setTopics] = useState<TopicData[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('userTopics');
      if (saved) return JSON.parse(saved);
    }
    return [];
  });
  const [routine, setRoutine] = useState<RoutineActivity[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('userRoutine');
      if (saved) return JSON.parse(saved);
    }
    return [];
  });
  const [workSchedule, setWorkSchedule] = useState<WorkSchedule | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('workSchedule');
      if (saved) return JSON.parse(saved);
    }
    return null;
  });
  const [showWizard, setShowWizard] = useState(false);
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [showRoutineModal, setShowRoutineModal] = useState(false);
  const [showWorkScheduleModal, setShowWorkScheduleModal] = useState(false);
  const [showDailyCheckIn, setShowDailyCheckIn] = useState(false);
  const [dailyCheckInShift, setDailyCheckInShift] = useState<ShiftType>('off');
  const [activeTopicDetails, setActiveTopicDetails] = useState<TopicData | null>(null);
  const [showAd, setShowAd] = useState(false);
  const [goalsAddedCount, setGoalsAddedCount] = useState(0);
  const [celebrationPhrase, setCelebrationPhrase] = useState<string | null>(null);
  const [activeMemory, setActiveMemory] = useState<GoalData | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'routine' | 'topics' | 'science' | 'profile'>('home');
  const [showAddMenu, setShowAddMenu] = useState(false);

  useEffect(() => {
    if (mounted && profile) {
      localStorage.setItem('userProfile', JSON.stringify(profile));
    }
  }, [profile, mounted]);

  useEffect(() => {
    if (mounted && goals.length > 0) {
      localStorage.setItem('userGoals', JSON.stringify(goals));
    }
  }, [goals, mounted]);

  useEffect(() => {
    if (mounted && topics.length > 0) {
      localStorage.setItem('userTopics', JSON.stringify(topics));
    }
  }, [topics, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('userRoutine', JSON.stringify(routine));
    }
  }, [routine, mounted]);

  useEffect(() => {
    if (mounted && workSchedule) {
      localStorage.setItem('workSchedule', JSON.stringify(workSchedule));
    }
  }, [workSchedule, mounted]);

  // Check for daily check-in
  useEffect(() => {
    if (!mounted || !workSchedule) return;
    
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    
    const shiftForToday = workSchedule.monthlyPlan[dateStr];
    const statusForToday = workSchedule.dailyStatus[dateStr];

    // If there's a shift scheduled today and user hasn't checked in yet
    let timeoutId: NodeJS.Timeout;
    if (shiftForToday && shiftForToday !== 'off' && !statusForToday) {
      timeoutId = setTimeout(() => {
        setDailyCheckInShift(shiftForToday);
        setShowDailyCheckIn(true);
      }, 0);
    }
    
    return () => clearTimeout(timeoutId);
  }, [mounted, workSchedule]);

  const handleProfileComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
  };

  const handleAddGoal = (goal: GoalData) => {
    setGoals([goal, ...goals]);
    setShowWizard(false);
    
    const newCount = goalsAddedCount + 1;
    setGoalsAddedCount(newCount);
    
    if (newCount === 3) {
      setTimeout(() => setShowAd(true), 500);
    }
  };

  const handleAddTopic = (topic: TopicData) => {
    setTopics([topic, ...topics]);
    setShowTopicModal(false);
    setActiveTopicDetails(topic); // Show details immediately after adding
  };

  const handleMarkTopicMastered = (id: string) => {
    setTopics(topics.map(t => t.id === id ? { ...t, status: 'mastered' } : t));
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#3b82f6', '#10b981']
    });
  };

  const handleSaveRoutine = (activities: RoutineActivity[]) => {
    setRoutine(activities);
    setShowRoutineModal(false);
  };

  const handleSaveWorkSchedule = (schedule: WorkSchedule) => {
    setWorkSchedule(schedule);
    setShowWorkScheduleModal(false);
  };

  const handleDailyCheckIn = (status: 'attended' | 'sick' | 'off') => {
    if (!workSchedule) return;
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    
    setWorkSchedule({
      ...workSchedule,
      dailyStatus: {
        ...workSchedule.dailyStatus,
        [dateStr]: status
      }
    });
    setShowDailyCheckIn(false);
  };

  const handleMarkDone = (id: string) => {
    setGoals(goals.map(g => g.id === id ? { ...g, status: 'done' } : g));
    
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#fbbf24', '#ffffff']
    });
    
    const randomPhrase = MOTIVATIONAL_PHRASES[Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length)];
    setCelebrationPhrase(randomPhrase);
    
    setTimeout(() => {
      setCelebrationPhrase(null);
    }, 3000);
  };

  if (!mounted) return null;

  if (!profile?.isSetupComplete) {
    return <Onboarding onComplete={handleProfileComplete} />;
  }

  const activeGoals = goals.filter(g => g.status === 'active');
  const doneGoals = goals.filter(g => g.status === 'done');

  return (
    <main className="max-w-4xl mx-auto p-6 pb-32">
      <header className="mb-8 pt-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {language === 'ar' ? 'أهلاً،' : 'Hallo,'} <span className="text-emerald-400">{profile.name}</span> 👋
          </h1>
          <p className="text-slate-400">{language === 'ar' ? 'تتبع إنجازاتك وحقق أحلامك' : 'Verfolge deine Erfolge und erreiche deine Träume'}</p>
        </div>
        <button
          onClick={() => setActiveTab('profile')}
          className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-700 hover:border-emerald-400 transition-colors bg-slate-800 flex items-center justify-center relative"
        >
          {profile.avatar ? (
            <Image src={profile.avatar} alt="Profile" fill className="object-cover" referrerPolicy="no-referrer" />
          ) : (
            <UserCircle size={28} className="text-slate-400" />
          )}
        </button>
      </header>

      {/* Achieved Goals (Memories) Section - Moved under header */}
      {doneGoals.length > 0 && (
        <section className="mb-12">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
            {doneGoals.map(goal => (
              <motion.button
                key={goal.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveMemory(goal)}
                className="snap-start shrink-0 w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 to-emerald-500 p-1"
              >
                <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center border-2 border-slate-900 overflow-hidden relative">
                  <span className="text-[10px] font-bold text-white text-center px-1 truncate w-full">
                    {goal.title}
                  </span>
                  <div className="absolute inset-0 bg-black/20" />
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            <DailyInfoSection profile={profile} />
            <PrayerTimesSection location={profile.location} />
            <WorkStatusSection schedule={workSchedule} />
            <RoutineSection activities={routine} onEdit={() => setShowRoutineModal(true)} compact={true} />
            <StatsSection goals={goals} routine={routine} />
            <DailyTipsSection profile={profile} topics={topics} />
            
            {/* Active Goals Section */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Target className="text-emerald-400" size={20} />
                {language === 'ar' ? 'الأهداف الحالية' : 'Aktuelle Ziele'}
              </h2>
              
              {activeGoals.length === 0 ? (
                <div className="text-center py-12 bg-slate-800/50 rounded-2xl border border-slate-700/50 border-dashed">
                  <p className="text-slate-500 mb-4">{language === 'ar' ? 'لا توجد أهداف حالية. ابدأ بإضافة هدف جديد!' : 'Keine aktuellen Ziele. Beginne mit dem Hinzufügen eines neuen Ziels!'}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatePresence>
                    {activeGoals.map(goal => (
                      <GoalCard key={goal.id} goal={goal} onMarkDone={handleMarkDone} />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </section>
          </motion.div>
        )}

        {activeTab === 'routine' && (
          <motion.div
            key="routine"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">{language === 'ar' ? 'خطة العمل' : 'Arbeitsplan'}</h2>
                <p className="text-slate-400 text-sm">{language === 'ar' ? 'إدارة الورديات وساعات العمل' : 'Schichten und Arbeitszeiten verwalten'}</p>
              </div>
              <button
                onClick={() => setShowWorkScheduleModal(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-xl transition-colors"
              >
                <Briefcase size={20} />
              </button>
            </div>

            <RoutineSection activities={routine} onEdit={() => setShowRoutineModal(true)} />
            <HealthAdviceSection profile={profile} />
          </motion.div>
        )}

        {activeTab === 'topics' && (
          <motion.div
            key="topics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {topics.length === 0 ? (
              <div className="text-center py-12 bg-slate-800/50 rounded-2xl border border-slate-700/50 border-dashed">
                <p className="text-slate-500 mb-4">{language === 'ar' ? 'لا توجد مواضيع تعلم حالية.' : 'Keine aktuellen Lernthemen.'}</p>
                <button
                  onClick={() => setShowTopicModal(true)}
                  className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-xl transition-colors text-sm font-medium"
                >
                  {language === 'ar' ? 'إضافة موضوع' : 'Thema hinzufügen'}
                </button>
              </div>
            ) : (
              <section>
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <BookOpen className="text-emerald-400" size={20} />
                  {language === 'ar' ? 'مواضيع التعلم' : 'Lernthemen'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatePresence>
                    {topics.map(topic => (
                      <TopicCard 
                        key={topic.id} 
                        topic={topic} 
                        onClick={() => setActiveTopicDetails(topic)}
                        onMarkMastered={handleMarkTopicMastered}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            )}
          </motion.div>
        )}

        {activeTab === 'science' && (
          <motion.div
            key="science"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <ScienceSection />
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-emerald-600/20 to-slate-800"></div>
              
              <div className="relative z-10">
                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-slate-800 bg-slate-700 mb-4 shadow-xl">
                  {profile.avatar ? (
                    <Image src={profile.avatar} alt="Profile" fill className="object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <UserCircle size={64} className="text-slate-400 w-full h-full p-4" />
                  )}
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">{profile.name}</h2>
                
                <div className="flex items-center justify-center gap-4 text-slate-400 text-sm mb-6">
                  {profile.location && (
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{CITIES.find(c => c.value === profile.location)?.[language === 'ar' ? 'label' : 'labelDe'] || profile.location}</span>
                    </div>
                  )}
                  {profile.gender && (
                    <div className="flex items-center gap-1">
                      <UserCircle size={16} />
                      <span>{profile.gender === 'male' ? (language === 'ar' ? 'ذكر' : 'Männlich') : (language === 'ar' ? 'أنثى' : 'Weiblich')}</span>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => setShowProfileModal(true)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-6 py-2.5 rounded-xl transition-colors text-sm font-bold flex items-center gap-2 mx-auto shadow-lg shadow-emerald-500/20"
                >
                  <Settings size={18} />
                  {language === 'ar' ? 'تعديل الملف الشخصي' : 'Profil bearbeiten'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Target className="text-emerald-400" size={20} />
                  {language === 'ar' ? 'الهدف الأكبر' : 'Hauptziel'}
                </h3>
                <p className="text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50">
                  {profile.mainGoal || (language === 'ar' ? 'لم تقم بتحديد هدفك الأكبر بعد.' : 'Du hast noch kein Hauptziel festgelegt.')}
                </p>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <BookOpen className="text-blue-400" size={20} />
                  {language === 'ar' ? 'موضوع التعلم' : 'Thema zum Lernen'}
                </h3>
                <p className="text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50">
                  {profile.learningTopic || (language === 'ar' ? 'لم تقم بتحديد موضوع للتعلم بعد.' : 'Du hast noch kein Thema zum Lernen festgelegt.')}
                </p>
              </div>
            </div>

            {profile.interests && profile.interests.length > 0 && (
              <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Star className="text-amber-400" size={20} />
                  {language === 'ar' ? 'الاهتمامات' : 'Interessen'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map(interest => {
                    const index = INTEREST_OPTIONS_AR.indexOf(interest);
                    const translatedInterest = index !== -1 && language === 'de' ? INTEREST_OPTIONS_DE[index] : interest;
                    return (
                      <span key={interest} className="bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-medium">
                        {translatedInterest}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals & Overlays */}
      <AnimatePresence>
        {showProfileModal && profile && (
          <ProfileModal 
            profile={profile} 
            onSave={(p) => { setProfile(p); setShowProfileModal(false); }} 
            onClose={() => setShowProfileModal(false)} 
          />
        )}

        {showWizard && (
          <AddGoalWizard onComplete={handleAddGoal} onCancel={() => setShowWizard(false)} />
        )}
        
        {showTopicModal && (
          <AddTopicModal onComplete={handleAddTopic} onClose={() => setShowTopicModal(false)} />
        )}

        {showRoutineModal && (
          <RoutineBuilderModal 
            initialActivities={routine} 
            onSave={handleSaveRoutine} 
            onClose={() => setShowRoutineModal(false)} 
          />
        )}

        {showWorkScheduleModal && (
          <WorkScheduleModal 
            initialSchedule={workSchedule} 
            onSave={handleSaveWorkSchedule} 
            onClose={() => setShowWorkScheduleModal(false)} 
          />
        )}

        {showDailyCheckIn && (
          <DailyCheckInModal 
            shift={dailyCheckInShift} 
            onCheckIn={handleDailyCheckIn} 
          />
        )}

        {activeTopicDetails && (
          <TopicDetailsModal topic={activeTopicDetails} onClose={() => setActiveTopicDetails(null)} />
        )}
        
        {showAd && (
          <AdPopup onClose={() => setShowAd(false)} />
        )}

        {activeMemory && (
          <MemorySlideshow goal={activeMemory} onClose={() => setActiveMemory(null)} />
        )}

        {celebrationPhrase && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="fixed inset-0 z-[150] flex items-center justify-center pointer-events-none"
          >
            <div className="bg-slate-900/80 backdrop-blur-md absolute inset-0" />
            <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-400 z-10 text-center px-4 leading-tight">
              {celebrationPhrase}
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Menu Overlay */}
      <AnimatePresence>
        {showAddMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[140] bg-slate-950/60 backdrop-blur-sm flex items-end justify-center pb-32"
            onClick={() => setShowAddMenu(false)}
          >
            <motion.div
              initial={{ y: 50, scale: 0.9 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.9 }}
              className="flex gap-6"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => { setShowAddMenu(false); setShowTopicModal(true); }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-110 transition-transform">
                  <BookOpen size={24} />
                </div>
                <span className="text-white text-sm font-medium bg-slate-900/80 px-3 py-1 rounded-full">{language === 'ar' ? 'موضوع' : 'Thema'}</span>
              </button>
              <button
                onClick={() => { setShowAddMenu(false); setShowWizard(true); }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 hover:scale-110 transition-transform">
                  <Target size={24} />
                </div>
                <span className="text-white text-sm font-medium bg-slate-900/80 px-3 py-1 rounded-full">{language === 'ar' ? 'هدف' : 'Ziel'}</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 z-[150] px-6 py-3 pb-safe">
        <div className="max-w-md mx-auto flex justify-between items-center relative">
          <button 
            onClick={() => setActiveTab('home')} 
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Home size={24} />
          </button>
          <button 
            onClick={() => setActiveTab('routine')} 
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'routine' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Calendar size={24} />
          </button>
          
          <div className="relative w-14 h-14 flex items-center justify-center">
            <button 
              onClick={() => setShowAddMenu(!showAddMenu)} 
              className={`absolute -top-6 bg-emerald-500 hover:bg-emerald-600 text-slate-900 w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 border-4 border-slate-950 transition-transform duration-300 ${showAddMenu ? 'rotate-45 bg-slate-700 text-white hover:bg-slate-600' : 'hover:scale-105'}`}
            >
              <Plus size={28} />
            </button>
          </div>

          <button 
            onClick={() => setActiveTab('topics')} 
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'topics' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <BookOpen size={24} />
          </button>
          <button 
            onClick={() => setActiveTab('science')} 
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'science' ? 'text-purple-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Microscope size={24} />
          </button>
        </div>
      </nav>
    </main>
  );
}
