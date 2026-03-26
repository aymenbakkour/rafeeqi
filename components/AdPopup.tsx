// components/AdPopup.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function AdPopup({ onClose }: { onClose: () => void }) {
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[200] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800 border border-slate-700 rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-slate-700">
          <motion.div 
            className="h-full bg-emerald-500"
            initial={{ width: '100%' }}
            animate={{ width: '0%' }}
            transition={{ duration: 15, ease: 'linear' }}
          />
        </div>

        <div className="mb-6 relative inline-flex items-center justify-center">
          <svg className="w-16 h-16 transform -rotate-90">
            <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-700" />
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 28}
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 28 }}
              transition={{ duration: 15, ease: 'linear' }}
              className="text-emerald-500"
            />
          </svg>
          <span className="absolute text-xl font-bold text-white">{timeLeft}</span>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4">إعلان ممول</h2>
        <p className="text-slate-400 mb-8">
          ارتقِ بأهدافك إلى المستوى التالي مع النسخة الاحترافية. احصل على إحصائيات متقدمة ودعم حصري.
        </p>

        <button
          onClick={onClose}
          disabled={timeLeft > 0}
          className={`w-full py-3 rounded-xl font-bold transition-all ${
            timeLeft > 0 
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
          }`}
        >
          {timeLeft > 0 ? `تخطي الإعلان بعد ${timeLeft} ثانية` : 'إغلاق الإعلان'}
        </button>
      </motion.div>
    </div>
  );
}
