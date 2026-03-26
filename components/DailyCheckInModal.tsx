// components/DailyCheckInModal.tsx
'use client';

import { motion } from 'motion/react';
import { Briefcase, Thermometer, Coffee } from 'lucide-react';
import { ShiftType } from './WorkScheduleModal';

export function DailyCheckInModal({ 
  shift, 
  onCheckIn 
}: { 
  shift: ShiftType, 
  onCheckIn: (status: 'attended' | 'sick' | 'off') => void 
}) {
  const shiftName = {
    morning: 'الصباحية',
    middle: 'المتوسطة',
    evening: 'المسائية',
    off: 'عطلة'
  }[shift];

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-700 p-8 text-center"
      >
        <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Briefcase className="text-blue-400" size={40} />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">صباح الخير!</h2>
        <p className="text-slate-300 mb-8">
          لديك اليوم وردية عمل <span className="font-bold text-blue-400">{shiftName}</span>. هل ذهبت للعمل اليوم؟
        </p>

        <div className="grid gap-4">
          <button
            onClick={() => onCheckIn('attended')}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-2xl transition-colors flex items-center justify-center gap-3 text-lg"
          >
            <Briefcase size={24} />
            نعم، أنا في العمل
          </button>
          
          <button
            onClick={() => onCheckIn('sick')}
            className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 px-6 rounded-2xl transition-colors flex items-center justify-center gap-3 text-lg"
          >
            <Thermometer size={24} className="text-rose-400" />
            لا، أنا مريض
          </button>

          <button
            onClick={() => onCheckIn('off')}
            className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 font-bold py-4 px-6 rounded-2xl transition-colors flex items-center justify-center gap-3 text-lg"
          >
            <Coffee size={24} />
            أخذت إجازة اليوم
          </button>
        </div>
      </motion.div>
    </div>
  );
}
