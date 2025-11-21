import React, { useState, useEffect } from 'react';
import { EducationLevel } from '../types';
import { 
  X, ArrowLeft, MessageSquare, HelpCircle, User, Search, Bell, Maximize, 
  Menu, ChevronDown, Book, BookOpen, FileText, Library, CheckSquare, GraduationCap, LayoutGrid
} from 'lucide-react';

interface InterfacePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  educationLevel: EducationLevel;
}

export const InterfacePreviewModal: React.FC<InterfacePreviewModalProps> = ({ isOpen, onClose, educationLevel }) => {
  const [view, setView] = useState<'dashboard' | 'detail'>('dashboard');

  useEffect(() => {
    if (isOpen) setView('dashboard');
  }, [isOpen]);

  if (!isOpen) return null;

  const isPreschool = educationLevel === EducationLevel.PRESCHOOL;

  // Mock Data Configuration
  const config = {
    schoolName: isPreschool ? "Trường Mầm Non AISAVA" : "TH, THCS và THPT AISAVA",
    userName: isPreschool ? "Nguyễn Thị Mai" : "Dương Thị Thắm",
    detailTitle: isPreschool ? "Sổ đăng bộ mầm non" : "Sổ đăng bộ Học sinh",
    menuItems: isPreschool 
      ? [
          { title: "Sổ đăng bộ giáo viên mầm non", icon: <BookOpen size={32} className="text-orange-500" />, target: false },
          { title: "Sổ đăng bộ mầm non", icon: <Book size={32} className="text-blue-500" />, target: true },
          { title: "Sổ ghi điểm thcs thpt", icon: <FileText size={32} className="text-amber-700" />, target: false },
        ]
      : [
          { title: "Sổ đăng bộ Học sinh", icon: <BookOpen size={32} className="text-blue-500" />, target: true },
          { title: "Sổ đăng bộ Giáo viên", icon: <Book size={32} className="text-orange-500" />, target: false },
        ]
  };

  // Sidebar Items for Detail View
  const sidebarItems = [
    "Khởi tạo sổ đăng bộ",
    "Đóng dấu ban hành sổ đăng bộ",
    "Cấp mã số đăng bộ",
    "Quản lý sổ đăng bộ"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-slate-50 w-full max-w-6xl h-[85vh] rounded-xl shadow-2xl overflow-hidden flex flex-col relative border border-white/20">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 z-50 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
        >
          <X size={20} />
        </button>

        {/* --- Header (Common) --- */}
        <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white h-14 flex items-center justify-between px-4 shadow-md flex-shrink-0">
          <div className="flex items-center gap-4">
             {view === 'detail' && (
               <button onClick={() => setView('dashboard')} className="hover:bg-white/20 p-1 rounded transition-colors">
                 <ArrowLeft size={20} />
               </button>
             )}
             <div className="flex items-center gap-2">
               <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold text-xs border-2 border-blue-200">
                  LOGO
               </div>
               <span className="font-bold truncate max-w-[200px] sm:max-w-md">{config.schoolName}</span>
             </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <button className="hidden sm:flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors">
              <MessageSquare size={16} /> Liên hệ
            </button>
            <button className="hidden sm:flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors">
              <HelpCircle size={16} /> Hướng dẫn sử dụng
            </button>
            <div className="flex items-center gap-2 bg-white text-blue-700 px-3 py-1.5 rounded-full font-medium shadow-sm">
              <User size={16} />
              <span className="hidden sm:inline">Xin chào, {config.userName}</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>

        {/* --- Content Body --- */}
        <div className="flex-1 overflow-hidden flex">
          
          {/* VIEW: DASHBOARD */}
          {view === 'dashboard' && (
            <div className="flex-1 overflow-y-auto bg-slate-50 p-8 flex flex-col items-center">
               <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 p-8 min-h-[400px]">
                  <div className="text-center mb-10">
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Hệ thống quản lý trường học</h2>
                    <p className="text-slate-500">Chọn chức năng bạn muốn sử dụng</p>
                  </div>

                  <div className="mb-8">
                    <div className="bg-purple-700 text-white py-2 px-4 rounded-t-lg font-bold text-center uppercase tracking-wide">
                      Quản lý sổ sách nhà trường
                    </div>
                    <div className="bg-white border border-slate-200 rounded-b-lg p-6 flex flex-wrap justify-center gap-6 shadow-inner bg-slate-50/30">
                       {config.menuItems.map((item, idx) => (
                         <button
                           key={idx}
                           onClick={() => item.target && setView('detail')}
                           className={`
                             flex flex-col items-center justify-center gap-3 w-40 h-36 rounded-lg border transition-all duration-200 bg-white
                             ${item.target 
                               ? 'border-blue-200 shadow-md hover:shadow-xl hover:scale-105 hover:border-blue-400 cursor-pointer' 
                               : 'border-slate-100 opacity-70 cursor-not-allowed hover:bg-slate-50'}
                           `}
                         >
                           <div className="p-3 bg-slate-50 rounded-full">
                              {item.icon}
                           </div>
                           <span className="text-sm font-medium text-slate-700 text-center px-2">{item.title}</span>
                         </button>
                       ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <div className="bg-amber-700 text-white py-2 px-4 rounded-t-lg font-bold text-center uppercase tracking-wide">
                      Quản lý học tập trực tuyến
                    </div>
                    <div className="bg-white border border-slate-200 rounded-b-lg p-6 flex flex-wrap justify-center gap-6 shadow-inner bg-slate-50/30">
                       <div className="flex flex-col items-center justify-center gap-3 w-40 h-36 rounded-lg border border-slate-200 bg-white opacity-70">
                          <Library size={28} className="text-slate-400" />
                          <span className="text-xs font-medium text-slate-600">Thư viện số</span>
                       </div>
                       <div className="flex flex-col items-center justify-center gap-3 w-40 h-36 rounded-lg border border-slate-200 bg-white opacity-70">
                          <Book size={28} className="text-slate-400" />
                          <span className="text-xs font-medium text-slate-600">Quản lý khóa học</span>
                       </div>
                       <div className="flex flex-col items-center justify-center gap-3 w-40 h-36 rounded-lg border border-slate-200 bg-white opacity-70">
                          <LayoutGrid size={28} className="text-slate-400" />
                          <span className="text-xs font-medium text-slate-600">Kho học liệu</span>
                       </div>
                       <div className="flex flex-col items-center justify-center gap-3 w-40 h-36 rounded-lg border border-slate-200 bg-white opacity-70">
                          <CheckSquare size={28} className="text-slate-400" />
                          <span className="text-xs font-medium text-slate-600">Duyệt học liệu</span>
                       </div>
                    </div>
                  </div>

               </div>
            </div>
          )}

          {/* VIEW: DETAIL */}
          {view === 'detail' && (
            <div className="flex-1 flex overflow-hidden">
              {/* Detail Sidebar */}
              <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col hidden md:flex flex-shrink-0">
                 <div className="p-4 flex items-center gap-3 border-b border-slate-800">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    </div>
                    <span className="font-bold text-white">MENU</span>
                 </div>
                 <nav className="flex-1 py-4">
                   {sidebarItems.map((item, idx) => (
                     <div 
                        key={idx} 
                        className={`px-4 py-3 cursor-pointer transition-colors flex items-center justify-between ${idx === 0 ? 'bg-slate-800 text-white border-l-4 border-blue-500' : 'hover:bg-slate-800'}`}
                     >
                        <span className="text-sm font-medium">{item}</span>
                     </div>
                   ))}
                 </nav>
              </aside>

              {/* Detail Main Content */}
              <main className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
                {/* Toolbar */}
                <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 flex-shrink-0">
                   <div className="flex items-center gap-4">
                      <Menu className="text-slate-500 md:hidden" />
                      <h3 className="font-semibold text-slate-800">{config.detailTitle}</h3>
                   </div>
                   <div className="flex items-center gap-3">
                      <Search className="text-slate-400" size={20} />
                      <Maximize className="text-slate-400" size={20} />
                      <Bell className="text-slate-400" size={20} />
                      <button onClick={() => setView('dashboard')} className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1.5 rounded-full transition-colors">
                        Quay lại trang chủ
                      </button>
                   </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-6 overflow-y-auto">
                  <h2 className="text-xl font-bold text-slate-800 mb-6">Khởi tạo sổ đăng bộ</h2>

                  {/* Filter Box */}
                  <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm mb-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">Tìm kiếm (Mã số)</label>
                          <div className="relative">
                            <input type="text" placeholder="Gõ từ khóa để tìm kiếm" className="w-full pl-4 pr-10 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                            <span className="absolute right-3 top-2 text-blue-600 text-xs font-semibold cursor-pointer">Tìm kiếm</span>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">Trạng thái</label>
                          <select className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                            <option>Tất cả</option>
                            <option>Đã khởi tạo</option>
                            <option>Chưa khởi tạo</option>
                          </select>
                        </div>
                     </div>
                     <div className="flex justify-end">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium text-sm shadow-sm transition-colors">
                           Khởi tạo sổ đăng bộ
                        </button>
                     </div>
                  </div>

                  {/* Table Placeholder */}
                  <div className="flex items-center justify-between mb-2 text-sm text-slate-600">
                     <span>Xem 25 dòng</span>
                     <div className="flex gap-2">
                        <span className="cursor-pointer hover:text-blue-600">Trước</span>
                        <span className="cursor-pointer hover:text-blue-600">Tiếp</span>
                     </div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-t-lg overflow-hidden">
                     <table className="w-full text-sm text-left">
                        <thead className="bg-blue-600 text-white">
                          <tr>
                            <th className="px-4 py-3 font-semibold">STT</th>
                            <th className="px-4 py-3 font-semibold border-l border-blue-500">Mã sổ</th>
                            <th className="px-4 py-3 font-semibold border-l border-blue-500">Niên khóa</th>
                            <th className="px-4 py-3 font-semibold border-l border-blue-500">Hiệu trưởng ký</th>
                            <th className="px-4 py-3 font-semibold border-l border-blue-500">Văn thư đóng dấu</th>
                            <th className="px-4 py-3 font-semibold border-l border-blue-500">Thao tác</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td colSpan={6} className="px-4 py-12 text-center text-slate-400 bg-slate-50">
                               <div className="flex flex-col items-center justify-center">
                                  <div className="w-16 h-16 bg-slate-200 rounded-full mb-3 flex items-center justify-center">
                                     <FileText size={32} className="text-slate-400" />
                                  </div>
                                  <p>Không có dữ liệu</p>
                               </div>
                            </td>
                          </tr>
                        </tbody>
                     </table>
                  </div>
                  <div className="flex justify-end gap-4 mt-2 text-sm text-slate-600">
                    <span className="cursor-pointer hover:text-blue-600">Trước</span>
                    <span className="cursor-pointer hover:text-blue-600">Tiếp</span>
                  </div>

                </div>
              </main>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
