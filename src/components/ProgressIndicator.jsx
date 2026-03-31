import React from 'react';
import { motion } from 'framer-motion';

const ProgressIndicator = ({ currentStep }) => {
  const steps = [
    { id: 1, label: 'Explore Events' },
    { id: 2, label: 'Event Rules' },
    { id: 3, label: 'Registration' }
  ];

  return (
    <div className="w-full max-w-2xl px-6 mx-auto relative z-50">
      <div className="relative flex justify-between items-center bg-background/50 backdrop-blur-xl py-4 px-8 rounded-3xl border border-white/10 shadow-2xl">
        {/* Background Line */}
        <div className="absolute top-1/2 left-0 w-full h-[0.5px] bg-white/10 -translate-y-1/2 z-0"></div>
        
        {/* Progress Line */}
        <motion.div 
          className="absolute top-1/2 left-0 h-[2px] bg-primary -translate-y-1/2 z-0 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        ></motion.div>

        {steps.map((step) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-3">
              <motion.div 
                animate={{ 
                  scale: isActive ? 1.2 : 1,
                  backgroundColor: isCompleted || isActive ? '#3b82f6' : '#1e1b4b',
                  borderColor: isActive ? '#3b82f6' : 'rgba(255,255,255,0.1)'
                }}
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-500 shadow-xl ${isActive ? 'shadow-primary/40' : ''}`}
              >
                {isCompleted ? (
                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                   </svg>
                ) : (
                  <span className={`text-xs font-black ${isActive ? 'text-white' : 'text-gray-500'}`}>{step.id}</span>
                )}
              </motion.div>
              
              <span className={`text-[10px] uppercase tracking-[0.2em] font-black transition-all duration-500 ${isActive ? 'text-primary' : 'text-gray-600'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;
