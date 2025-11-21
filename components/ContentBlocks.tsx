import React from 'react';
import { Play, UserCog, UserCheck, Stamp, CheckSquare, Eye } from 'lucide-react';
import { EducationLevel } from '../types';

export const Step1Content: React.FC = () => (
  <div className="space-y-4">
    <div className="bg-blue-50/50 rounded-lg p-4 border-l-4 border-blue-500">
      <h4 className="text-blue-800 font-semibold mb-1">1. Tại sao cần liên kết CSDL ngành?</h4>
      <p className="text-slate-600 text-sm leading-relaxed">
        Cần liên kết CSDL ngành thì mới có dữ liệu giáo viên, học sinh, xếp lớp, phân công giảng dạy để thực hiện Sổ đăng bộ.
      </p>
    </div>

    <div className="bg-slate-50/80 rounded-lg p-4 border-l-4 border-slate-300">
      <h4 className="text-slate-800 font-semibold mb-2">2. Cần lưu ý gì?</h4>
      <ul className="list-disc list-inside space-y-1 text-sm text-slate-600 ml-1">
        <li>Cần đảm bảo dữ liệu trên CSDL ngành chính xác.</li>
        <li><span className="text-red-600 font-medium">Phải đăng nhập bằng tài khoản admin</span> để liên kết dữ liệu.</li>
      </ul>
    </div>

    <div className="bg-white rounded-lg p-4 border border-slate-100 flex items-center justify-between flex-wrap gap-4">
      <span className="text-blue-800 font-semibold text-sm">3. Xem thao tác mẫu</span>
      <a 
        href="https://drive.google.com/file/d/1ipNsT9jCvWB8IAyabp55V9_36T6Ec5Wy/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
      >
        <Play size={16} fill="currentColor" />
        Xem thao tác
      </a>
    </div>
  </div>
);

export const Step2Content: React.FC = () => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 p-4 rounded-lg border border-slate-100">
    <div>
      <h4 className="text-blue-800 font-semibold mb-1">Thao tác phân quyền</h4>
      <p className="text-slate-500 text-sm">Hướng dẫn admin thiết lập quyền truy cập và tác vụ cho Học vụ, Hiệu trưởng và Văn thư.</p>
    </div>
    <a 
      href="https://drive.google.com/file/d/15Rs1S5_KtaXRiurdsO1rOFm4sk-rxtWW/view?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
    >
      <Play size={16} fill="currentColor" />
      Xem thao tác
    </a>
  </div>
);

interface Step3ContentProps {
  activeTab: EducationLevel;
  onShowPreview: (step: string) => void;
}

export const Step3Content: React.FC<Step3ContentProps> = ({ activeTab, onShowPreview }) => {
  return (
    <div className="space-y-5">
      {/* Role 1: Học vụ */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
          <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
              <UserCog size={20} />
          </div>
          <h4 className="font-bold text-slate-800 text-lg">1. Học vụ</h4>
        </div>
        <ul className="space-y-2">
           <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3 text-slate-700">
                  <CheckSquare size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-slate-900">1.1</strong> Khởi tạo sổ đăng bộ</span>
              </div>
              <button 
                onClick={() => onShowPreview('1.1')}
                className="flex items-center gap-2 text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap border border-blue-100"
              >
                  <Eye size={14} />
                  Xem giao diện
              </button>
           </li>
           <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3 text-slate-700">
                  <CheckSquare size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-slate-900">1.2</strong> Cấp mã số đăng bộ</span>
              </div>
              <button 
                onClick={() => onShowPreview('1.2')}
                className="flex items-center gap-2 text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap border border-blue-100"
              >
                  <Eye size={14} />
                  Xem giao diện
              </button>
           </li>
           <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3 text-slate-700">
                  <CheckSquare size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-slate-900">1.3</strong> Đồng bộ dữ liệu</span>
              </div>
              <button 
                onClick={() => onShowPreview('1.3')}
                className="flex items-center gap-2 text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap border border-blue-100"
              >
                  <Eye size={14} />
                  Xem giao diện
              </button>
           </li>
        </ul>
      </div>

      {/* Role 2: Hiệu trưởng */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
          <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
              <UserCheck size={20} />
          </div>
          <h4 className="font-bold text-slate-800 text-lg">2. Hiệu trưởng</h4>
        </div>
        <ul className="space-y-2">
           <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3 text-slate-700">
                  <CheckSquare size={18} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-slate-900">2.1</strong> Duyệt khởi tạo sổ đăng bộ</span>
              </div>
              <button 
                onClick={() => onShowPreview('2.1')}
                className="flex items-center gap-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap border border-indigo-100"
              >
                  <Eye size={14} />
                  Xem giao diện
              </button>
           </li>
           <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3 text-slate-700">
                  <CheckSquare size={18} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-slate-900">2.2</strong> Ký số cuối năm</span>
              </div>
              <button 
                onClick={() => onShowPreview('2.2')}
                className="flex items-center gap-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap border border-indigo-100"
              >
                  <Eye size={14} />
                  Xem giao diện
              </button>
           </li>
        </ul>
      </div>

      {/* Role 3: Văn thư */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
              <Stamp size={20} />
          </div>
          <h4 className="font-bold text-slate-800 text-lg">3. Văn thư</h4>
        </div>
        <ul className="space-y-2">
           <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3 text-slate-700">
                  <CheckSquare size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-slate-900">3.1</strong> Đóng dấu ban hành sổ đăng bộ</span>
              </div>
              <button 
                onClick={() => onShowPreview('3.1')}
                className="flex items-center gap-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap border border-emerald-100"
              >
                  <Eye size={14} />
                  Xem giao diện
              </button>
           </li>
           <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3 text-slate-700">
                  <CheckSquare size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-slate-900">3.2</strong> Ký số đóng dấu cuối năm</span>
              </div>
              <button 
                onClick={() => onShowPreview('3.2')}
                className="flex items-center gap-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap border border-emerald-100"
              >
                  <Eye size={14} />
                  Xem giao diện
              </button>
           </li>
        </ul>
      </div>
    </div>
  );
};