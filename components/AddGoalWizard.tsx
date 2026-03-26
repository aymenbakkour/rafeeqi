// components/AddGoalWizard.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, List, Wrench, Users, Calendar, CheckCircle2 } from 'lucide-react';

export type GoalData = {
  id: string;
  title: string;
  type: string;
  tools: string;
  supporters: string;
  date: string;
  status: 'active' | 'done';
};

const steps = [
  { id: 'title', label: 'عنوان الهدف', icon: Target, placeholder: 'مثال: تعلم العزف على البيانو' },
  { id: 'type', label: 'نوع الهدف', icon: List, placeholder: 'مثال: شخصي، مهني، صحي' },
  { id: 'tools', label: 'الأدوات المطلوبة', icon: Wrench, placeholder: 'مثال: بيانو، دروس أونلاين' },
  { id: 'supporters', label: 'الداعمون', icon: Users, placeholder: 'مثال: العائلة، الأصدقاء' },
  { id: 'date', label: 'تاريخ الإنجاز المتوقع', icon: Calendar, placeholder: 'مثال: 2024-12-31', type: 'date' },
];

export function AddGoalWizard({ onComplete, onCancel }: { onComplete: (goal: GoalData) => void, onCancel: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<GoalData>>({});

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(c => c + 1);
    } else {
      onComplete({
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title || '',
        type: formData.type || '',
        tools: formData.tools || '',
        supporters: formData.supporters || '',
        date: formData.date || '',
        status: 'active',
      });
    }
  };

  const StepIcon = steps[currentStep].icon;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-700"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-emerald-400">إضافة هدف جديد</h2>
            <button onClick={onCancel} className="text-slate-400 hover:text-white transition-colors">
              إلغاء
            </button>
          </div>

          <div className="relative h-48">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4 text-emerald-400">
                  <StepIcon size={32} />
                </div>
                <h3 className="text-lg font-medium mb-4">{steps[currentStep].label}</h3>
                <input
                  type={steps[currentStep].type || 'text'}
                  value={formData[steps[currentStep].id as keyof GoalData] || ''}
                  onChange={(e) => setFormData({ ...formData, [steps[currentStep].id]: e.target.value })}
                  placeholder={steps[currentStep].placeholder}
                  className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-right"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex justify-between items-center">
            <div className="flex gap-1">
              {steps.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentStep ? 'w-6 bg-emerald-400' : 'w-2 bg-slate-600'}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-2 px-6 rounded-xl transition-colors flex items-center gap-2"
            >
              {currentStep === steps.length - 1 ? (
                <>إضافة <CheckCircle2 size={18} /></>
              ) : (
                'التالي'
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
