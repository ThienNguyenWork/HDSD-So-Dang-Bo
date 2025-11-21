import React from 'react';
import { EducationLevel } from '../types';
import { GraduationCap, Baby } from 'lucide-react';

interface TabSwitcherProps {
  activeTab: EducationLevel;
  onTabChange: (tab: EducationLevel) => void;
}

export const TabSwitcher: React.FC<TabSwitcherProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex justify-center mb-8">
      <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex relative">
        {/* Background slider animation could go here, but keeping it simple with conditional classes */}
        
        <button
          onClick={() => onTabChange(EducationLevel.PRESCHOOL)}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
            activeTab === EducationLevel.PRESCHOOL
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Baby size={18} />
          Sổ Đăng Bộ Mầm Non
        </button>

        <button
          onClick={() => onTabChange(EducationLevel.K12)}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
            activeTab === EducationLevel.K12
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <GraduationCap size={18} />
          Sổ Đăng Bộ Các Cấp
        </button>
      </div>
    </div>
  );
};