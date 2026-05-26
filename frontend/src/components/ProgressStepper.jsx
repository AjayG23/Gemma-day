import React from 'react';

/**
 * ProgressStepper component displaying fake loading milestones.
 */
export default function ProgressStepper({ currentStep, steps = [] }) {
  return (
    <div className="w-full bg-dark-800/20 backdrop-blur-md border border-dark-700/30 rounded-2xl p-6 shadow-md">
      <div className="space-y-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-brand-violet uppercase tracking-wider">AI Execution Pipeline</span>
          <span className="text-xs text-slate-400 font-mono">Step {Math.min(currentStep + 1, steps.length)} of {steps.length}</span>
        </div>
        
        {/* Stepper timeline wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStep;
            const isActive = idx === currentStep;
            const isPending = idx > currentStep;
            
            return (
              <div 
                key={step} 
                className={`relative flex items-center space-x-3 p-4 rounded-xl border transition-all duration-300 ${
                  isActive 
                    ? 'bg-brand-violet/5 border-brand-violet/50 shadow-md shadow-brand-violet/5 scale-[1.01]' 
                    : isCompleted
                      ? 'bg-dark-800/40 border-dark-700/40' 
                      : 'bg-dark-900/20 border-dark-800/40 opacity-55'
                }`}
              >
                {/* Step indicator icon */}
                <div className="shrink-0">
                  {isCompleted ? (
                    <div className="w-8 h-8 rounded-full bg-brand-emerald/10 border border-brand-emerald text-brand-emerald flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  ) : isActive ? (
                    <div className="w-8 h-8 rounded-full bg-brand-violet/20 border border-brand-violet text-brand-violet flex items-center justify-center relative">
                      <span className="absolute inset-0 rounded-full bg-brand-violet/30 animate-ping" />
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-dark-800 border border-dark-700 text-slate-500 flex items-center justify-center font-mono text-sm">
                      {idx + 1}
                    </div>
                  )}
                </div>
                
                {/* Step content */}
                <div className="min-w-0">
                  <div className={`text-sm font-semibold truncate ${
                    isActive ? 'text-white' : isCompleted ? 'text-slate-300' : 'text-slate-500'
                  }`}>
                    {step}
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wide">
                    {isCompleted ? 'Finished' : isActive ? 'Processing...' : 'Queueing'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
