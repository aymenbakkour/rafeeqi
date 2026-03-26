// components/MemorySlideshow.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { GoalData } from './AddGoalWizard';

export function MemorySlideshow({ goal, onClose }: { goal: GoalData, onClose: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slides = [
    { title: 'الهدف', content: goal.title },
    { title: 'الأدوات والمتطلبات', content: goal.tools },
    { title: 'الداعمون', content: goal.supporters },
    { title: 'تاريخ الإنجاز', content: goal.date },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev === slides.length - 1) {
          clearInterval(timer);
          setTimeout(onClose, 2000); // Close after last slide finishes
          return prev;
        }
        return prev + 1;
      });
    }, 3000); // 3 seconds per slide

    return () => clearInterval(timer);
  }, [onClose, slides.length]);

  return (
    <div className="fixed inset-0 bg-slate-950 z-[100] flex flex-col">
      {/* Progress Bars */}
      <div className="flex gap-1 p-4 pt-8 z-10">
        {slides.map((_, idx) => (
          <div key={idx} className="h-1 flex-1 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-amber-400"
              initial={{ width: idx < currentIndex ? '100%' : '0%' }}
              animate={{ width: idx === currentIndex ? '100%' : idx < currentIndex ? '100%' : '0%' }}
              transition={{ duration: idx === currentIndex ? 3 : 0, ease: 'linear' }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex justify-between items-center px-4 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-slate-900 font-bold text-xs">
            إنجاز
          </div>
          <span className="text-white font-medium text-sm">ذكريات النجاح</span>
        </div>
        <button onClick={onClose} className="text-white p-2">
          <X size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 relative flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h3 className="text-amber-400 text-xl font-medium mb-4 tracking-wider uppercase opacity-80">
              {slides[currentIndex].title}
            </h3>
            <p className="text-white text-4xl md:text-6xl font-bold leading-tight">
              {slides[currentIndex].content || '—'}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50 pointer-events-none" />
    </div>
  );
}
