import React from 'react';
import { TimelineStepProps } from '../types';

export const TimelineStep: React.FC<TimelineStepProps> = ({ stepNumber, title, children, isLast = false }) => {
  return (
    <div className="relative flex gap-6 pb-12">
      {/* Vertical Line */}
      {!isLast && (
        <div className="absolute left-[1.35rem] top-12 bottom-0 w-0.5 bg-slate-200" />
      )}

      {/* Step Circle */}
      <div className="flex-shrink-0 z-10">
        <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-lg border-4 border-white ring-1 ring-blue-100">
          {stepNumber}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow pt-1">
        <h3 className="text-lg font-bold text-slate-800 mb-4 uppercase tracking-wide">{title}</h3>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            {children}
        </div>
      </div>
    </div>
  );
};