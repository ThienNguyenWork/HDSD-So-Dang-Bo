
import React, { useState, useEffect } from 'react';
import { EducationLevel } from '../types';
import { 
  ArrowLeft, MessageSquare, HelpCircle, User, Search, Bell, Maximize, 
  Menu, ChevronDown, Book, BookOpen, FileText, Library, CheckSquare, LayoutGrid, X, Download, Printer
} from 'lucide-react';

interface InterfacePreviewPageProps {
  onBack: () => void;
  educationLevel: EducationLevel;
  stepId: string;
}

export const InterfacePreviewPage: React.FC<InterfacePreviewPageProps> = ({ onBack, educationLevel, stepId }) => {
  // Initialize view based on stepId
  // Steps 1.2, 1.3, 2.1, 2.2, 3.1, and 3.2 go directly to detail view
  const [view, setView] = useState<'dashboard' | 'detail'>(['1.2', '1.3', '2.1', '2.2', '3.1', '3.2'].includes(stepId) ? 'detail' : 'dashboard');
  const [subView, setSubView] = useState<'list' | 'detail'>('list'); // New sub-view state for 1.3 and 2.2
  
  const [showInitModal, setShowInitModal] = useState(false);
  const [showBookModal, setShowBookModal] = useState(false); // New state for Book View
  
  const [hasData, setHasData] = useState(false);
  const [isSigned, setIsSigned] = useState(false);
  const [isStamped, setIsStamped] = useState(false);
  const [isSynced, setIsSynced] = useState(false);

  const isPreschool = educationLevel === EducationLevel.PRESCHOOL;

  useEffect(() => {
     // Reset state when step changes
     if (stepId === '1.2') {
         setView('detail');
         setSubView('list');
         setHasData(true);
         setIsSynced(false);
     } else if (stepId === '1.3') {
         setView('detail');
         setSubView('list');
         setHasData(true);
         setIsSynced(false);
     } else if (stepId === '2.1') {
         setView('detail');
         setSubView('list');
         setIsSigned(false);
         setHasData(true);
         setIsSynced(false);
     } else if (stepId === '2.2') {
         setView('detail');
         setSubView('list');
         setIsSigned(false);
         setHasData(true);
         setIsSynced(false);
     } else if (stepId === '3.1') {
         setView('detail');
         setSubView('list');
         setIsSigned(true);
         setIsStamped(false);
         setHasData(true);
         setIsSynced(false);
     } else if (stepId === '3.2') {
         setView('detail');
         setSubView('list');
         setIsSigned(true);
         setIsStamped(false);
         setHasData(true);
         setIsSynced(false);
     } else {
         setView('dashboard');
         setSubView('list');
         setHasData(false);
         setIsSigned(false);
         setIsStamped(false);
         setIsSynced(false);
     }
  }, [stepId]);

  // Configuration based on Role/Step
  const isAcademicStep = stepId === '1.1';
  const isGrantCodeStep = stepId === '1.2';
  const isSyncStep = stepId === '1.3';
  const isPrincipalStep = stepId === '2.1' || stepId === '2.2';
  const isClerkStep = stepId === '3.1' || stepId === '3.2';

  // Logic for "Management View" (Card Layout) - Used for 1.3 (Sync), 2.2 (Principal Sign End Year), and 3.2 (Clerk Sign End Year)
  const isManagerView = isSyncStep || stepId === '2.2' || stepId === '3.2';

  // Determine User Name
  let userName = "";
  if (isPrincipalStep) {
      userName = isPreschool ? "Nguyễn Thị Hồng Nhung" : "Nguyễn Thị Miền";
  } else if (isClerkStep) {
      userName = isPreschool ? "Nguyễn Thị Mai" : "Dương Thị Thẩm";
  } else {
      // Academic Affairs (1.1, 1.2, 1.3)
      userName = isPreschool ? "Nguyễn Thị Mai" : "Dương Thị Thẩm";
  }

  // Determine Detail Title
  let detailTitle = "";
  if (stepId === '2.1') {
      detailTitle = "Duyệt khởi tạo sổ đăng bộ";
  } else if (stepId === '2.2') {
      detailTitle = "Quản lý sổ đăng bộ";
  } else if (stepId === '3.1') {
      detailTitle = "Đóng dấu ban hành sổ đăng bộ";
  } else if (stepId === '3.2') {
      detailTitle = "Quản lý sổ đăng bộ";
  } else if (isGrantCodeStep) {
      detailTitle = "Cấp mã số đăng bộ";
  } else if (isSyncStep) {
      detailTitle = "Quản lý sổ đăng bộ";
  } else {
      detailTitle = isPreschool ? "Sổ đăng bộ mầm non" : "Sổ đăng bộ Học sinh";
  }

  const config = {
    schoolName: isPreschool ? "Trường Mầm Non AISAVA" : "TH, THCS và THPT AISAVA",
    userName: userName,
    detailTitle: detailTitle,
    menuItems: isPreschool 
      ? [
          { title: "Sổ đăng bộ giáo viên mầm non", icon: <BookOpen size={32} className="text-orange-500" />, target: false },
          { title: "Sổ đăng bộ mầm non", icon: <Book size={32} className="text-blue-500" />, target: true },
        ]
      : [
          { title: "Sổ đăng bộ Học sinh", icon: <BookOpen size={32} className="text-blue-500" />, target: true },
          { title: "Sổ đăng bộ Giáo viên", icon: <Book size={32} className="text-orange-500" />, target: false },
        ]
  };

  // Sidebar Items logic
  const getSidebarItems = () => {
      if (isAcademicStep || isClerkStep || isGrantCodeStep || isSyncStep) {
          return [
            "Khởi tạo sổ đăng bộ",
            "Đóng dấu ban hành sổ đăng bộ",
            "Cấp mã số đăng bộ",
            "Quản lý sổ đăng bộ"
          ];
      }
      if (isPrincipalStep) {
          return [
            "Duyệt khởi tạo sổ đăng bộ",
            "Quản lý sổ đăng bộ",
            "Tra cứu",
            "Báo cáo thống kê"
          ];
      }
      return [];
  };

  const sidebarItems = getSidebarItems();

  // Active Sidebar Item Index
  const getActiveSidebarIndex = () => {
      if (isPrincipalStep) {
          if (stepId === '2.2') return 1; // Quản lý sổ đăng bộ
          return 0; // Duyệt khởi tạo (default)
      }
      
      if (isSyncStep) return 3; // "Quản lý sổ đăng bộ"
      if (isGrantCodeStep) return 2; // "Cấp mã số đăng bộ"
      if (stepId === '3.2') return 3; // "Quản lý sổ đăng bộ"
      if (isClerkStep && stepId === '3.1') return 1; // "Đóng dấu ban hành sổ đăng bộ"
      return 0; // "Khởi tạo sổ đăng bộ" (Default)
  };

  const activeSidebarIndex = getActiveSidebarIndex();

  const handleSave = () => {
    setHasData(true);
    setShowInitModal(false);
  };

  const handleCloseModal = () => {
    setShowInitModal(false);
  };

  const handleBatchSign = () => {
      setIsSigned(true);
  };
  
  const handleRemoveSignature = () => {
      setIsSigned(false);
  };

  const handleBatchStamp = () => {
      setIsStamped(true);
  };

  const handleSync = () => {
    setIsSynced(true);
  };

  const openSyncDetail = () => {
      setSubView('detail');
  };

  const closeSyncDetail = () => {
      setSubView('list');
  };
  
  const handleViewBook = () => {
      setShowBookModal(true);
  };

  // Data definitions
  const approvalData = {
      code: isPreschool ? 'mntestaisavaHS2526' : 'liencapaisavaHS2530',
      period: isPreschool ? '2025 - 2026' : '2025 - 2030',
      principal: isPreschool ? 'Nguyễn Thị Hồng Nhung' : 'Nguyễn Thị Miền',
      clerk: isPreschool ? 'Nguyễn Thị Mai' : 'Dương Thị Thẩm'
  };

  const grantCodeDataPreschool = [
    { stt: 1, code: 'HS074222006765', studentId: '7484718880', name: 'Nguyễn Phi Dũng', gender: 'Nam', dob: '17/12/2022', enrollDate: '01/08/2025', class: 'Mầm 1', status: 'Đang học' },
    { stt: 2, code: 'HS096222006573', studentId: '9684700354', name: 'Nguyễn Thanh Điền', gender: 'Nam', dob: '06/02/2022', enrollDate: '01/08/2025', class: 'Mầm 1', status: 'Đang học' },
    { stt: 3, code: 'HS074222004838', studentId: '7484742849', name: 'La Nguyễn Bảo Khang', gender: 'Nam', dob: '13/10/2022', enrollDate: '01/08/2025', class: 'Mầm 1', status: 'Đang học' },
  ];

  const grantCodeDataK12 = [
    { stt: 1, code: 'HS079310031189', studentId: '7966004966', name: 'Đinh Nguyễn Quỳnh Anh', gender: 'Nữ', dob: '04/01/2010', enrollDate: '01/08/2025', class: '10A1', status: 'Đang học' },
    { stt: 2, code: 'HS079310006442', studentId: '7960829560', name: 'Văn Thiên Anh', gender: 'Nữ', dob: '08/12/2010', enrollDate: '01/08/2025', class: '10A1', status: 'Đang học' },
  ];

  const grantCodeData = isPreschool ? grantCodeDataPreschool : grantCodeDataK12;

  const syncDataPreschool = [
    { stt: 1, code: 'HS074323008832', name: 'Ken Nguyễn Minh Tú', gender: 'Nữ', dob: '12/10/2023', class: 'nhà trẻ', status: 'Đang học' },
    { stt: 2, code: 'HS074323002979', name: 'Đặng Phương Thảo Anh', gender: 'Nữ', dob: '12/05/2023', class: 'nhà trẻ', status: 'Đang học' },
    { stt: 3, code: 'HS008323001057', name: 'Khổng Dương Ánh Kim', gender: 'Nữ', dob: '03/03/2023', class: 'nhà trẻ', status: 'Đang học' },
    { stt: 4, code: 'HS074323000197', name: 'Phạm Trần Thảo My', gender: 'Nữ', dob: '10/01/2023', class: 'nhà trẻ', status: 'Đang học' },
    { stt: 5, code: 'HS084223004700', name: 'Phạm Anh Khôi', gender: 'Nam', dob: '20/09/2023', class: 'nhà trẻ', status: 'Đang học' },
  ];

  const syncDataK12 = [
    { stt: 1, code: 'HS060319006930', name: 'Lưu Nhã An', gender: 'Nữ', dob: '07/08/2019', class: '1A2', status: 'Đang học' },
    { stt: 2, code: 'HS079319011740', name: 'Huỳnh Gia An', gender: 'Nữ', dob: '24/04/2019', class: '1A2', status: 'Đang học' },
    { stt: 3, code: 'HS079219031984', name: 'Vương Quốc Bảo', gender: 'Nam', dob: '03/10/2019', class: '1A2', status: 'Đang học' },
    { stt: 4, code: 'HS083319008170', name: 'Nguyễn Hồ Tâm Châu', gender: 'Nữ', dob: '11/11/2019', class: '1A2', status: 'Đang học' },
  ];

  const syncData = isPreschool ? syncDataPreschool : syncDataK12;

  // Book Content Data (Mock based on provided images)
  const bookContentDataPreschool = [
      {
          stt: 1,
          id: "HS079224017065",
          name: "LÊ NGUYỄN THIÊN AN",
          gender: "Nam",
          dob: "03/06/2024",
          pob: "Bệnh viện phụ sản Mê Kông",
          nation: "01",
          address: "4/1 Ấp 44",
          father: { name: "Lê Hiệu Tựu", job: "Lao động tự do" },
          mother: { name: "Nguyễn Hoàng Thuý Phượng", job: "Kế toán" },
          in: { cls: "06-18 tháng", group: "3-12 Tháng" }
      },
      {
        stt: 2,
        id: "HS079324026491",
        name: "DƯƠNG NGUYỄN YÊN CHI",
        gender: "Nữ",
        dob: "03/10/2024",
        pob: "Bệnh viện Từ Dũ",
        nation: "01",
        address: "29/19 Ấp 18",
        father: { name: "Dương Văn Thạch", job: "Nhân viên văn phòng" },
        mother: { name: "Nguyễn Thị Trang", job: "Nhân viên văn phòng" },
        in: { cls: "06-18 tháng", group: "3-12 Tháng" }
      },
      {
        stt: 3,
        id: "HS079324014687",
        name: "NGUYỄN NGỌC DIỆP",
        gender: "Nữ",
        dob: "31/05/2024",
        pob: "Bệnh viện đa khoa khu vực Hóc Môn",
        nation: "01",
        address: "43/4B Ấp 10",
        father: { name: "Nguyễn Hồ Tây", job: "Công nhân" },
        mother: { name: "Nguyễn Thị Ngọc Quyên", job: "Nội trợ" },
        in: { cls: "06-18 tháng", group: "3-12 Tháng" }
      },
      {
        stt: 4,
        id: "HS079224008656",
        name: "TRƯƠNG NGUYỄN PHÚC HUY",
        gender: "Nam",
        dob: "17/04/2024",
        pob: "Bệnh viện Từ Dũ",
        nation: "01",
        address: "23/3A Ấp 41",
        father: { name: "Trương Đức Vinh", job: "HLV dạy bơi" },
        mother: { name: "Nguyễn Như Quỳnh", job: "Kinh doanh tự do" },
        in: { cls: "06-18 tháng", group: "3-12 Tháng" }
      },
      {
        stt: 5,
        id: "HS079224016581",
        name: "LÊ NGUYỄN THIÊN KHANG",
        gender: "Nam",
        dob: "03/06/2024",
        pob: "Bệnh viện phụ sản Mê Kông",
        nation: "01",
        address: "4/1 Ấp 44",
        father: { name: "Lê Hiệu Tựu", job: "Lao động tự do" },
        mother: { name: "Nguyễn Hoàng Thuý Phượng", job: "Kế toán" },
        in: { cls: "06-18 tháng", group: "3-12 Tháng" }
      }
  ];

  const bookContentDataK12 = [
    {
        stt: 1,
        id: "HS060319006930",
        name: "Lưu Nhã An",
        gender: "Nữ",
        dob: "07/08/2019",
        pob: "Bệnh Viện Đa Khoa - Tỉnh Bình Thuận",
        nation: "01",
        address: "",
        father: { name: "Lưu Bình", job: "Kiến trúc sư" },
        mother: { name: "Nguyễn Thị Ngọc Thảo", job: "Nhân viên văn phòng" },
        in: { year: "25-26", cls: "1A2", reason: "Trúng tuyển" }
    },
    {
        stt: 2,
        id: "HS079319011740",
        name: "Huỳnh Gia An",
        gender: "Nữ",
        dob: "24/04/2019",
        pob: "Bệnh viện Phụ Sản Quốc Tế Sài Gòn",
        nation: "01",
        address: "",
        father: { name: "Huỳnh Văn Thiên", job: "NVVP" },
        mother: { name: "Đỗ Thị Mỹ Linh", job: "NVVP" },
        in: { year: "25-26", cls: "1A2", reason: "Trúng tuyển" }
    },
    {
        stt: 3,
        id: "HS079219031984",
        name: "Vương Quốc Bảo",
        gender: "Nam",
        dob: "03/10/2019",
        pob: "Bệnh viện Từ Dũ",
        nation: "04",
        address: "",
        father: { name: "Vương Quốc Vũ", job: "Thiết kế" },
        mother: { name: "Châu Quỳnh Anh", job: "Nội trợ" },
        in: { year: "25-26", cls: "1A2", reason: "Trúng tuyển" }
    },
    {
        stt: 4,
        id: "HS083319008170",
        name: "Nguyễn Hồ Tâm Châu",
        gender: "Nữ",
        dob: "11/11/2019",
        pob: "Bệnh viện Từ Dũ",
        nation: "01",
        address: "",
        father: { name: "Nguyễn Lễ", job: "Kỹ sư" },
        mother: { name: "Hồ Thảo Nguyên", job: "Kế toán" },
        in: { year: "25-26", cls: "1A2", reason: "Trúng tuyển" }
    },
  ];

  const bookContentData = isPreschool ? bookContentDataPreschool : bookContentDataK12;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-in fade-in duration-300 font-sans">
      
      {/* --- Header (Common) --- */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white h-14 flex items-center justify-between px-4 shadow-md flex-shrink-0 sticky top-0 z-40">
        <div className="flex items-center gap-4">
           {/* Back Button logic */}
           {view === 'detail' && !['1.2', '1.3', '2.1', '2.2', '3.1', '3.2'].includes(stepId) ? (
             <button onClick={() => setView('dashboard')} className="hover:bg-white/20 p-1 rounded transition-colors">
               <ArrowLeft size={20} />
             </button>
           ) : (
             <button onClick={onBack} className="hover:bg-white/20 py-1 px-2 rounded transition-colors flex items-center gap-1 text-xs font-medium bg-white/10">
               <ArrowLeft size={16} />
               <span className="hidden sm:inline">Quay lại hướng dẫn</span>
             </button>
           )}
           
           <div className="flex items-center gap-2 border-l border-white/20 pl-4 ml-2">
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
      <div className="flex-1 flex flex-col relative">
        
        {/* VIEW: DASHBOARD */}
        {view === 'dashboard' && (
          <div className="flex-1 bg-slate-50 p-8 flex flex-col items-center animate-in slide-in-from-left-4 duration-300">
             <div className="w-full max-w-5xl bg-white rounded-2xl shadow-sm border border-slate-200 p-10 min-h-[500px]">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-800 mb-2">Hệ thống quản lý trường học</h2>
                  <p className="text-slate-500 text-lg">Chọn chức năng bạn muốn sử dụng</p>
                </div>

                <div className="mb-10">
                  <div className="bg-purple-700 text-white py-3 px-4 rounded-t-lg font-bold text-center uppercase tracking-wide text-lg">
                    Quản lý sổ sách nhà trường
                  </div>
                  <div className="bg-white border border-slate-200 rounded-b-lg p-8 flex flex-wrap justify-center gap-8 shadow-inner bg-slate-50/30">
                     {config.menuItems.map((item, idx) => (
                       <button
                         key={idx}
                         onClick={() => {
                            if (item.target) {
                                setView('detail');
                                setHasData(false); 
                            }
                         }}
                         className={`
                           flex flex-col items-center justify-center gap-4 w-48 h-40 rounded-xl border transition-all duration-200 bg-white
                           ${item.target 
                             ? 'border-blue-200 shadow-md hover:shadow-xl hover:scale-105 hover:border-blue-400 cursor-pointer ring-4 ring-transparent hover:ring-blue-50' 
                             : 'border-slate-100 opacity-70 cursor-not-allowed hover:bg-slate-50'}
                         `}
                       >
                         <div className="p-4 bg-slate-50 rounded-full">
                            {item.icon}
                         </div>
                         <span className="text-sm font-bold text-slate-700 text-center px-2">{item.title}</span>
                       </button>
                     ))}
                  </div>
                </div>

             </div>
          </div>
        )}

        {/* VIEW: DETAIL */}
        {view === 'detail' && (
          <div className="flex-1 flex animate-in slide-in-from-right-4 duration-300 h-[calc(100vh-3.5rem)]">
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
                      className={`px-4 py-3 cursor-pointer transition-colors flex items-center justify-between ${
                          idx === activeSidebarIndex
                          ? 'bg-slate-800 text-white border-l-4 border-blue-500' 
                          : 'hover:bg-slate-800'
                      }`}
                   >
                      <span className="text-sm font-medium">{item}</span>
                   </div>
                 ))}
               </nav>
            </aside>

            {/* Detail Main Content */}
            <main className="flex-1 flex flex-col bg-slate-50 overflow-hidden relative">
              
              {/* Case: Management View Detailed Sub-View (Modal/Overlay Replacement) */}
              {/* Applies to Step 1.3, 2.2 and 3.2 */}
              {isManagerView && subView === 'detail' ? (
                  <div className="absolute inset-0 z-10 bg-slate-100 flex flex-col animate-in zoom-in-95 duration-200">
                      <div className="bg-[#5C54EA] text-white px-6 py-3 flex justify-between items-center shadow-md flex-shrink-0">
                          <div className="flex flex-col">
                              <h3 className="text-lg font-bold">Sổ đăng bộ niên khóa {approvalData.period}</h3>
                              <span className="text-xs opacity-80">Quyển số: {approvalData.code}</span>
                          </div>
                          <div className="flex gap-2">
                              <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-4 py-1.5 rounded font-bold text-sm transition-colors">
                                  Xem quy trình
                              </button>
                              <button onClick={closeSyncDetail} className="bg-[#1FBBA6] hover:bg-teal-600 text-white px-4 py-1.5 rounded font-bold text-sm transition-colors">
                                  Đóng
                              </button>
                          </div>
                      </div>
                      
                      <div className="flex-1 overflow-y-auto p-6">
                          {/* Top Panels */}
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                              {/* Info Panel */}
                              <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
                                  <h4 className="font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">Thông tin chung</h4>
                                  <div className="space-y-3 text-sm">
                                      <div className="flex justify-between">
                                          <span className="text-slate-500">Niên khóa:</span>
                                          <span className="font-medium">{approvalData.period}</span>
                                      </div>
                                      <div className="flex justify-between">
                                          <span className="text-slate-500">Ngày tạo:</span>
                                          <span className="font-medium">20/11/2025</span>
                                      </div>
                                      <div className="flex justify-between">
                                          <span className="text-slate-500">Số học sinh:</span>
                                          <span className="font-medium">{isSynced ? (isPreschool ? 26 : 41) : 0}</span>
                                      </div>
                                  </div>
                              </div>

                              {/* Action Panel */}
                              <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200 lg:col-span-2">
                                   <div className="flex gap-2 mb-4">
                                       {isSyncStep && (
                                            <button 
                                                onClick={handleSync}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded text-sm font-medium shadow-sm"
                                            >
                                                Đồng bộ
                                            </button>
                                       )}
                                       <button 
                                            onClick={handleViewBook}
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded text-sm font-medium shadow-sm"
                                       >
                                            Xem sổ
                                       </button>
                                       <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded text-sm font-medium shadow-sm">Xuất Excel</button>
                                       {isSyncStep && (
                                            <div className="ml-auto text-xs text-slate-500 flex flex-col items-end justify-center">
                                                    <span>Lần đồng bộ gần nhất - ngày</span>
                                                    {isSynced ? (
                                                    <span className="text-slate-800 font-medium">20/11/2025 09:43:28</span>
                                                    ) : (
                                                    <span className="text-red-500">Để đảm bảo dữ liệu mới nhất, xin quý Thầy Cô vui lòng đồng bộ</span>
                                                    )}
                                            </div>
                                       )}
                                       {!isSyncStep && (
                                            <div className="ml-auto text-xs text-slate-500 flex flex-col items-end justify-center">
                                                <span>Lần đồng bộ gần nhất - ngày 20/11/2025 09:43:28</span>
                                                <span className="text-red-500">Để đảm bảo dữ liệu mới nhất, xin quý Thầy Cô vui lòng đồng bộ</span>
                                            </div>
                                       )}
                                   </div>
                                   
                                   <div className="overflow-x-auto">
                                       <table className="w-full text-sm text-left">
                                            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                                                <tr>
                                                    <th className="px-3 py-2">Năm học</th>
                                                    <th className="px-3 py-2">Khối lớp</th>
                                                    <th className="px-3 py-2">Người ký</th>
                                                    <th className="px-3 py-2">Người đóng dấu</th>
                                                    <th className="px-3 py-2">Thao tác</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {isPreschool ? (
                                                    <tr>
                                                        <td className="px-3 py-3">2025-2026</td>
                                                        <td className="px-3 py-3">Nhóm trẻ</td>
                                                        <td className="px-3 py-3">
                                                            {isPrincipalStep && !isSigned ? (
                                                                <div className="flex items-center gap-2">
                                                                    <button onClick={handleBatchSign} className="bg-blue-600 text-white text-xs px-3 py-1 rounded shadow hover:bg-blue-700 transition-colors font-semibold whitespace-nowrap">Ký số</button>
                                                                    <span className="font-medium text-blue-800">{approvalData.principal}</span>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    <div className="font-medium text-blue-800">{approvalData.principal}</div>
                                                                    <div className={isSigned ? "text-emerald-600 text-xs font-medium" : "text-orange-500 text-xs"}>
                                                                        {isSigned ? "Đã ký - 20/11/2025" : "Chưa ký"}
                                                                    </div>
                                                                </>
                                                            )}
                                                        </td>
                                                        <td className="px-3 py-3">
                                                            {stepId === '3.2' && !isStamped ? (
                                                                <div className="flex items-center gap-2">
                                                                    <button onClick={handleBatchStamp} className="bg-blue-600 text-white text-xs px-3 py-1 rounded shadow hover:bg-blue-700 transition-colors font-semibold whitespace-nowrap">Đóng dấu</button>
                                                                    <div className="font-medium text-blue-800">{approvalData.clerk}</div>
                                                                </div>
                                                            ) : (
                                                                <div className="flex items-center gap-2">
                                                                    {stepId !== '3.2' && !isStamped && (
                                                                        <span className="bg-slate-300 text-slate-500 text-[10px] px-2 py-0.5 rounded cursor-not-allowed">Đóng dấu</span>
                                                                    )}
                                                                    <div>
                                                                        <div className="font-medium text-blue-800">{approvalData.clerk}</div>
                                                                        <div className={isStamped ? "text-emerald-600 text-xs font-medium" : "text-orange-500 text-xs"}>
                                                                            {isStamped ? "Đã đóng dấu - 20/11/2025" : "Chưa đóng dấu"}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td className="px-3 py-3">
                                                            {stepId === '2.2' && isSigned && (
                                                                <button onClick={handleRemoveSignature} className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded shadow transition-colors font-semibold whitespace-nowrap">Xóa chữ ký</button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    // K12 Rows
                                                    [1, 2, 3, 4, 5].map((offset) => (
                                                        <tr key={offset}>
                                                            <td className="px-3 py-3">{2024 + offset}-{2025 + offset}</td>
                                                            <td className="px-3 py-3">Khối 0{offset}</td>
                                                            <td className="px-3 py-3">
                                                                {offset === 1 && isPrincipalStep && !isSigned ? (
                                                                     <div className="flex items-center gap-2">
                                                                        <button onClick={handleBatchSign} className="bg-blue-600 text-white text-xs px-3 py-1 rounded shadow hover:bg-blue-700 transition-colors font-semibold whitespace-nowrap">Ký số</button>
                                                                        <span className="font-medium text-blue-800">Nguyễn Thị Miền</span>
                                                                     </div>
                                                                ) : (
                                                                    <>
                                                                        <div className="font-medium text-blue-800">Nguyễn Thị Miền</div>
                                                                        <div className={offset === 1 && isSigned ? "text-emerald-600 text-xs font-medium" : "text-orange-500 text-xs"}>
                                                                            {offset === 1 && isSigned ? "Đã ký - 20/11/2025" : "Chưa ký"}
                                                                        </div>
                                                                    </>
                                                                )}
                                                            </td>
                                                            <td className="px-3 py-3">
                                                                {offset === 1 && stepId === '3.2' && !isStamped ? (
                                                                     <div className="flex items-center gap-2">
                                                                        <button onClick={handleBatchStamp} className="bg-blue-600 text-white text-xs px-3 py-1 rounded shadow hover:bg-blue-700 transition-colors font-semibold whitespace-nowrap">Đóng dấu</button>
                                                                        <div className="font-medium text-blue-800">Dương Thị Thẩm</div>
                                                                     </div>
                                                                ) : (
                                                                    <div className="flex items-center gap-2">
                                                                        {offset === 1 && stepId !== '3.2' && !isStamped && (
                                                                            <span className="bg-slate-300 text-slate-500 text-[10px] px-2 py-0.5 rounded cursor-not-allowed">Đóng dấu</span>
                                                                        )}
                                                                        <div>
                                                                            <div className="font-medium text-blue-800">Dương Thị Thẩm</div>
                                                                            <div className={offset === 1 && isStamped ? "text-emerald-600 text-xs font-medium" : "text-orange-500 text-xs"}>
                                                                                {offset === 1 && isStamped ? "Đã đóng dấu - 20/11/2025" : "Chưa đóng dấu"}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </td>
                                                            <td className="px-3 py-3">
                                                                {offset === 1 && stepId === '2.2' && isSigned && (
                                                                    <button onClick={handleRemoveSignature} className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded shadow transition-colors font-semibold whitespace-nowrap">Xóa chữ ký</button>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                       </table>
                                   </div>
                              </div>
                          </div>

                          {/* Student List */}
                          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                              <h4 className="font-bold text-slate-800 mb-4">Danh sách học sinh trong sổ đăng bộ</h4>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                  <div>
                                      <label className="block text-xs font-semibold text-slate-500 mb-1">Khối học</label>
                                      <select className="w-full px-3 py-2 border border-slate-300 rounded text-sm outline-none">
                                          <option>Tất cả</option>
                                      </select>
                                  </div>
                                  <div>
                                      <label className="block text-xs font-semibold text-slate-500 mb-1">Lớp học</label>
                                      <select className="w-full px-3 py-2 border border-slate-300 rounded text-sm outline-none">
                                          <option>Tất cả</option>
                                      </select>
                                  </div>
                                  <div>
                                      <label className="block text-xs font-semibold text-slate-500 mb-1">Tìm kiếm (Mã số đăng bộ | Mã định danh | Họ và tên)</label>
                                      <div className="relative">
                                        <input type="text" placeholder="Gõ từ khóa để tìm kiếm" className="w-full pl-3 pr-12 py-2 border border-slate-300 rounded text-sm outline-none" />
                                        <span className="absolute right-3 top-2 text-blue-600 text-xs font-bold cursor-pointer">Tìm kiếm</span>
                                      </div>
                                  </div>
                              </div>

                              <div className="flex items-center justify-between mb-2 text-sm text-slate-600">
                                <span>Xem 25 dòng</span>
                                <div className="flex gap-2">
                                    <span className="cursor-pointer hover:text-blue-600">Trước</span>
                                    {isSynced && <span className="bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded text-xs">1</span>}
                                    {isSynced && <span className="cursor-pointer hover:bg-slate-200 w-6 h-6 flex items-center justify-center rounded text-xs">2</span>}
                                    <span className="cursor-pointer hover:text-blue-600">Tiếp</span>
                                </div>
                              </div>

                              <div className="bg-white border border-slate-200 rounded-t overflow-hidden">
                                  <table className="w-full text-sm text-left">
                                      <thead className="bg-[#1976D2] text-white">
                                          <tr>
                                              <th className="px-3 py-3 font-semibold border-r border-blue-400/50">STT</th>
                                              <th className="px-3 py-3 font-semibold border-r border-blue-400/50">Mã số đăng bộ</th>
                                              <th className="px-3 py-3 font-semibold border-r border-blue-400/50">Họ và tên</th>
                                              <th className="px-3 py-3 font-semibold border-r border-blue-400/50">Giới tính</th>
                                              <th className="px-3 py-3 font-semibold border-r border-blue-400/50">Ngày sinh</th>
                                              <th className="px-3 py-3 font-semibold border-r border-blue-400/50">Lớp</th>
                                              <th className="px-3 py-3 font-semibold">Trạng thái</th>
                                          </tr>
                                      </thead>
                                      <tbody>
                                          {!isSynced && isSyncStep ? (
                                              <tr>
                                                  <td colSpan={7} className="px-4 py-12 text-center text-slate-400">
                                                      <div className="flex flex-col items-center justify-center">
                                                          <div className="w-16 h-16 bg-slate-100 rounded-full mb-2 flex items-center justify-center">
                                                            <FileText size={32} className="text-slate-300" />
                                                          </div>
                                                          <p>Không có dữ liệu</p>
                                                      </div>
                                                  </td>
                                              </tr>
                                          ) : (
                                              syncData.map((row, idx) => (
                                                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors text-slate-700">
                                                    <td className="px-3 py-3 text-center font-bold">{row.stt}</td>
                                                    <td className="px-3 py-3 font-bold text-blue-600 hover:underline cursor-pointer">{row.code}</td>
                                                    <td className="px-3 py-3 font-medium">{row.name}</td>
                                                    <td className="px-3 py-3">{row.gender}</td>
                                                    <td className="px-3 py-3">{row.dob}</td>
                                                    <td className="px-3 py-3">{row.class}</td>
                                                    <td className="px-3 py-3 text-center">
                                                        <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-medium">{row.status}</span>
                                                    </td>
                                                </tr>
                                              ))
                                          )}
                                      </tbody>
                                  </table>
                              </div>
                              <div className="flex justify-end gap-4 mt-2 text-sm text-slate-600">
                                <span className="cursor-pointer hover:text-blue-600">Trước</span>
                                <span className="cursor-pointer hover:text-blue-600">Tiếp</span>
                              </div>
                          </div>
                      </div>
                  </div>
              ) : (
                  // Standard Toolbar for other views
                  <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <Menu className="text-slate-500 md:hidden" />
                        <h3 className="font-semibold text-slate-800 text-lg">{config.detailTitle}</h3>
                    </div>
                    <div className="flex items-center gap-3">
                        <Search className="text-slate-400" size={20} />
                        <Maximize className="text-slate-400" size={20} />
                        <Bell className="text-slate-400" size={20} />
                        {!['1.2', '1.3', '2.1', '2.2', '3.1', '3.2'].includes(stepId) ? (
                            <button onClick={() => setView('dashboard')} className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded-full transition-colors shadow-sm font-medium">
                            Quay lại trang chủ
                            </button>
                        ) : (
                            <button onClick={onBack} className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded-full transition-colors shadow-sm font-medium">
                            Quay lại trang chủ
                            </button>
                        )}
                    </div>
                </div>
              )}


              {/* Content Area (Standard) - Only show if NOT in subView 'detail' */}
              {subView !== 'detail' && (
                  <div className="flex-1 p-6 overflow-y-auto">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">
                        {detailTitle}
                    </h2>

                    {/* Filter Box */}
                    {isManagerView ? (
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-6">
                             <label className="block text-xs font-semibold text-slate-500 mb-2">Tìm kiếm (Số đăng bộ)</label>
                             <div className="relative">
                                <input type="text" placeholder="Gõ từ khóa để tìm kiếm" className="w-full pl-4 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                                <span className="absolute right-3 top-2.5 text-blue-600 text-xs font-bold cursor-pointer hover:text-blue-800">Tìm kiếm</span>
                             </div>
                        </div>
                    ) : (
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                {isGrantCodeStep ? (
                                    <label className="block text-xs font-semibold text-slate-500 mb-2">Tìm kiếm (Mã số đăng bộ | Tên học sinh)</label>
                                ) : (
                                    <label className="block text-xs font-semibold text-slate-500 mb-2">Tìm kiếm (Mã số)</label>
                                )}
                                <div className="relative">
                                <input type="text" placeholder="Gõ từ khóa để tìm kiếm" className="w-full pl-4 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                                <span className="absolute right-3 top-2.5 text-blue-600 text-xs font-bold cursor-pointer hover:text-blue-800">Tìm kiếm</span>
                                </div>
                            </div>
                            <div>
                                {isGrantCodeStep ? (
                                    <label className="block text-xs font-semibold text-slate-500 mb-2">Trạng thái sử dụng</label>
                                ) : (
                                    <label className="block text-xs font-semibold text-slate-500 mb-2">Trạng thái</label>
                                )}
                                
                                <select className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                {isGrantCodeStep ? (
                                    <>
                                        <option>Đã cấp</option>
                                        <option>Chưa cấp</option>
                                    </>
                                ) : (
                                    <>
                                        <option>Tất cả</option>
                                        <option>Đã khởi tạo</option>
                                        <option>Chưa khởi tạo</option>
                                    </>
                                )}
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            {/* Step 1.1 Action */}
                            {isAcademicStep && (
                                <button 
                                    onClick={() => setShowInitModal(true)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-md hover:shadow-lg transition-all"
                                >
                                    Khởi tạo sổ đăng bộ
                                </button>
                            )}
                            {/* Step 1.2 Action */}
                            {isGrantCodeStep && (
                                <button 
                                    className="bg-[#5C54EA] hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-md hover:shadow-lg transition-all"
                                >
                                    Cấp mã số đăng bộ
                                </button>
                            )}
                            {/* Step 2.1 Action (Approval) */}
                            {isPrincipalStep && stepId !== '2.2' && (
                                <button 
                                    onClick={handleBatchSign}
                                    disabled={isSigned}
                                    className={`px-6 py-2.5 rounded-lg font-bold text-sm shadow-md transition-all ${isSigned ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-[#5C54EA] hover:bg-indigo-700 text-white hover:shadow-lg'}`}
                                >
                                    {isSigned ? 'Đã ký số' : 'Ký số hàng loạt'}
                                </button>
                            )}
                            {/* Step 3.1 Action */}
                            {isClerkStep && (
                                <button 
                                    onClick={handleBatchStamp}
                                    disabled={isStamped}
                                    className={`px-6 py-2.5 rounded-lg font-bold text-sm shadow-md transition-all ${isStamped ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-[#5C54EA] hover:bg-indigo-700 text-white hover:shadow-lg'}`}
                                >
                                    {isStamped ? 'Đã đóng dấu' : 'Đóng dấu ban hành hàng loạt'}
                                </button>
                            )}
                        </div>
                        </div>
                    )}

                    {/* Data Display Section */}
                    {isManagerView ? (
                        /* CARD VIEW FOR 1.3, 2.2 and 3.2 */
                         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[400px]">
                            <div className="inline-block bg-blue-100 border border-blue-200 rounded-xl overflow-hidden w-full max-w-md shadow-sm">
                                <div className="bg-blue-200/50 p-4 text-center border-b border-blue-200">
                                    <h3 className="text-lg font-bold text-slate-800">{approvalData.code}</h3>
                                    <p className="text-blue-600 font-bold">Sổ đăng bộ niên khóa {approvalData.period}</p>
                                </div>
                                <div className="p-4">
                                    {isPreschool ? (
                                        <div className="text-sm text-slate-700 mb-4 flex flex-wrap items-center gap-2">
                                            <span>Nhóm trẻ (2025-2026) <span className="text-slate-500 italic">(Năm hiện tại)</span></span>
                                            <span className={`text-xs font-medium px-1.5 py-0.5 rounded border ${isSigned ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-orange-500 bg-orange-50 border-orange-100'}`}>
                                                {isSigned ? 'Đã ký' : 'Chưa ký'}
                                            </span>
                                            <span className={`text-xs font-medium px-1.5 py-0.5 rounded border ${isStamped ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-orange-500 bg-orange-50 border-orange-100'}`}>
                                                {isStamped ? 'Đã đóng dấu' : 'Chưa đóng dấu'}
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="text-sm space-y-2 mb-4">
                                            <div className="flex justify-between items-center py-1 border-b border-blue-100/50">
                                                <span>Khối 01 (2025-2026) <span className="text-slate-500 italic text-xs">(Năm hiện tại)</span></span>
                                                <div className="flex gap-1">
                                                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${isSigned ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-orange-500 bg-orange-50 border-orange-100'}`}>
                                                        {isSigned ? 'Đã ký' : 'Chưa ký'}
                                                    </span>
                                                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${isStamped ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-orange-500 bg-orange-50 border-orange-100'}`}>
                                                        {isStamped ? 'Đã đóng dấu' : 'Chưa đóng dấu'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-center py-1 border-b border-blue-100/50 text-slate-500">
                                                <span>Khối 02 (2026-2027)</span>
                                                <span className="text-red-400 text-[10px]">Chưa bắt đầu năm học</span>
                                            </div>
                                            <div className="flex justify-between items-center py-1 border-b border-blue-100/50 text-slate-500">
                                                <span>Khối 03 (2027-2028)</span>
                                                <span className="text-red-400 text-[10px]">Chưa bắt đầu năm học</span>
                                            </div>
                                            <div className="flex justify-between items-center py-1 border-b border-blue-100/50 text-slate-500">
                                                <span>Khối 04 (2028-2029)</span>
                                                <span className="text-red-400 text-[10px]">Chưa bắt đầu năm học</span>
                                            </div>
                                            <div className="flex justify-between items-center py-1 text-slate-500">
                                                <span>Khối 05 (2029-2030)</span>
                                                <span className="text-red-400 text-[10px]">Chưa bắt đầu năm học</span>
                                            </div>
                                        </div>
                                    )}
                                    <button 
                                        onClick={openSyncDetail}
                                        className="w-full py-2 bg-white border border-blue-200 text-blue-600 font-medium rounded hover:bg-blue-50 transition-colors text-sm"
                                    >
                                        Xem chi tiết
                                    </button>
                                </div>
                            </div>
                         </div>
                    ) : (
                        /* TABLE VIEW FOR 1.1, 1.2, 2.1, 3.1 */
                        <>
                            <div className="flex items-center justify-between mb-3 text-sm text-slate-600">
                            <span className="font-medium">Xem 25 dòng</span>
                            <div className="flex gap-2">
                                    {isGrantCodeStep && isPreschool ? (
                                        <div className="flex gap-1">
                                            <span className="bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded text-xs">1</span>
                                            <span className="hover:bg-slate-200 cursor-pointer w-6 h-6 flex items-center justify-center rounded text-xs">2</span>
                                            <span className="hover:bg-slate-200 cursor-pointer w-6 h-6 flex items-center justify-center rounded text-xs">3</span>
                                            <span className="hover:bg-slate-200 cursor-pointer w-6 h-6 flex items-center justify-center rounded text-xs">4</span>
                                            <span className="hover:bg-slate-200 cursor-pointer w-6 h-6 flex items-center justify-center rounded text-xs">5</span>
                                            <span className="px-1">...</span>
                                            <span className="hover:bg-slate-200 cursor-pointer w-6 h-6 flex items-center justify-center rounded text-xs">8</span>
                                        </div>
                                    ) : (
                                        (hasData) && (
                                            <span className="bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded text-xs">1</span>
                                        )
                                    )}
                                <span className="cursor-pointer hover:text-blue-600 hover:bg-slate-100 px-2 py-1 rounded">Trước</span>
                                <span className="cursor-pointer hover:text-blue-600 hover:bg-slate-100 px-2 py-1 rounded">Tiếp</span>
                            </div>
                            </div>
                            <div className="bg-white border border-slate-200 rounded-t-xl overflow-hidden shadow-sm min-h-[200px]">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-[#1976D2] text-white">
                                    <tr>
                                    {isGrantCodeStep ? (
                                        <>
                                            <th className="px-3 py-4 font-semibold w-12 text-center border-r border-blue-400/50">STT</th>
                                            <th className="px-3 py-4 font-semibold border-r border-blue-400/50">Mã số đăng bộ</th>
                                            <th className="px-3 py-4 font-semibold border-r border-blue-400/50">Mã HS</th>
                                            <th className="px-3 py-4 font-semibold border-r border-blue-400/50">Họ và tên</th>
                                            <th className="px-3 py-4 font-semibold border-r border-blue-400/50">Giới tính</th>
                                            <th className="px-3 py-4 font-semibold border-r border-blue-400/50">Ngày sinh</th>
                                            <th className="px-3 py-4 font-semibold border-r border-blue-400/50">Ngày nhập học</th>
                                            <th className="px-3 py-4 font-semibold border-r border-blue-400/50">Lớp</th>
                                            <th className="px-3 py-4 font-semibold text-center">Trạng thái</th>
                                        </>
                                    ) : (
                                        <>
                                            <th className="px-4 py-4 font-semibold w-16 text-center border-r border-blue-400/50">STT</th>
                                            <th className="px-4 py-4 font-semibold border-r border-blue-400/50">Mã sổ</th>
                                            <th className="px-4 py-4 font-semibold border-r border-blue-400/50">Niên khóa</th>
                                            <th className="px-4 py-4 font-semibold border-r border-blue-400/50">Hiệu trưởng ký</th>
                                            <th className="px-4 py-4 font-semibold border-r border-blue-400/50">Văn thư đóng dấu</th>
                                            <th className="px-4 py-4 font-semibold text-center">Thao tác</th>
                                        </>
                                    )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {!hasData ? (
                                        <tr>
                                        <td colSpan={isGrantCodeStep ? 9 : 6} className="px-4 py-16 text-center text-slate-400 bg-slate-50">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="w-20 h-20 bg-slate-200/50 rounded-full mb-4 flex items-center justify-center">
                                                <FileText size={40} className="text-slate-300" />
                                                </div>
                                                <p className="font-medium">Không có dữ liệu hiển thị</p>
                                            </div>
                                        </td>
                                        </tr>
                                    ) : (
                                        isGrantCodeStep ? (
                                            // Render rows for Grant Code
                                            grantCodeData.map((row, idx) => (
                                                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors text-slate-700">
                                                    <td className="px-3 py-3 text-center font-bold">{row.stt}</td>
                                                    <td className="px-3 py-3">{row.code}</td>
                                                    <td className="px-3 py-3">{row.studentId}</td>
                                                    <td className="px-3 py-3 font-medium">{row.name}</td>
                                                    <td className="px-3 py-3">{row.gender}</td>
                                                    <td className="px-3 py-3">{row.dob}</td>
                                                    <td className="px-3 py-3">{row.enrollDate}</td>
                                                    <td className="px-3 py-3">{row.class}</td>
                                                    <td className="px-3 py-3 text-center text-emerald-600">{row.status}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            // Render standard row for other steps
                                            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                                <td className="px-4 py-4 text-center font-medium text-slate-900">1</td>
                                                <td className="px-4 py-4 text-slate-700">
                                                    {approvalData.code}
                                                </td>
                                                <td className="px-4 py-4 text-slate-700">
                                                    {approvalData.period}
                                                </td>
                                                {/* Principal Column */}
                                                <td className="px-4 py-4">
                                                    <div className="text-xs space-y-1">
                                                        <p><span className="text-slate-500">Họ và tên:</span> <span className="font-semibold text-blue-800">{approvalData.principal}</span></p>
                                                        
                                                        {isPrincipalStep ? (
                                                            <>
                                                                <p>
                                                                    <span className="text-slate-500">Trạng thái:</span> 
                                                                    {isSigned ? (
                                                                        <span className="text-emerald-600 font-medium ml-1">Đã ký</span>
                                                                    ) : (
                                                                        <span className="text-orange-500 font-medium ml-1">Chưa ký</span>
                                                                    )}
                                                                </p>
                                                                {isSigned && (
                                                                    <p className="text-slate-500 italic">Ngày ký: 20/11/2025</p>
                                                                )}
                                                            </>
                                                        ) : isClerkStep ? (
                                                            // In Step 3.1/3.2, Principal is already signed
                                                            <>
                                                                <p><span className="text-slate-500">Trạng thái:</span> <span className="text-emerald-600 font-medium ml-1">Đã ký</span></p>
                                                                <p className="text-slate-500 italic">Ngày ký: 20/11/2025</p>
                                                            </>
                                                        ) : (
                                                            // In Step 1.1
                                                            <p><span className="text-slate-500">Trạng thái:</span> <span className="text-orange-500">Chưa ký</span></p>
                                                        )}
                                                    </div>
                                                </td>
                                                {/* Clerk Column */}
                                                <td className="px-4 py-4">
                                                    <div className="text-xs space-y-1">
                                                        <p><span className="text-slate-500">Họ và tên:</span> <span className="font-semibold text-blue-800">{approvalData.clerk}</span></p>
                                                        
                                                        {isClerkStep ? (
                                                            <>
                                                                <p>
                                                                    <span className="text-slate-500">Trạng thái:</span> 
                                                                    {isStamped ? (
                                                                        <span className="text-emerald-600 font-medium ml-1">Đã đóng dấu</span>
                                                                    ) : (
                                                                        <span className="text-orange-500 font-medium ml-1">Chưa đóng dấu</span>
                                                                    )}
                                                                </p>
                                                                {isStamped && (
                                                                    <p className="text-slate-500 italic">Ngày đóng dấu: 20/11/2025</p>
                                                                )}
                                                            </>
                                                        ) : (
                                                            <p><span className="text-slate-500">Trạng thái:</span> <span className="text-orange-500">Chưa đóng dấu</span></p>
                                                        )}
                                                    </div>
                                                </td>
                                                {/* Action Column */}
                                                <td className="px-4 py-4 text-center">
                                                    <button className="text-blue-600 hover:text-blue-800 font-medium text-xs hover:underline">
                                                        {isPrincipalStep ? 'Xem và ký số' : (isClerkStep ? 'Xem và đóng dấu sổ' : 'Xem sổ')}
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                            </div>
                            <div className="flex justify-end gap-4 mt-4 text-sm text-slate-600">
                            {(hasData) && !isGrantCodeStep && (
                                    <span className="bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded text-xs">1</span>
                                )}
                                {isGrantCodeStep && isPreschool && (
                                    <div className="flex gap-1">
                                        <span className="bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded text-xs">1</span>
                                        <span className="cursor-pointer w-6 h-6 flex items-center justify-center rounded text-xs hover:bg-slate-100">...</span>
                                        <span className="cursor-pointer w-6 h-6 flex items-center justify-center rounded text-xs hover:bg-slate-100">8</span>
                                    </div>
                                )}
                            <span className="cursor-pointer hover:text-blue-600">Trước</span>
                            <span className="cursor-pointer hover:text-blue-600">Tiếp</span>
                            </div>
                        </>
                    )}

                  </div>
              )}

              {/* --- INITIALIZATION MODAL (Only for 1.1) --- */}
              {showInitModal && isAcademicStep && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-slate-100 rounded-lg shadow-2xl w-full max-w-4xl overflow-hidden animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="bg-[#5C54EA] text-white px-6 py-4 flex justify-between items-center">
                            <h3 className="text-lg font-bold uppercase tracking-wide">Khởi tạo sổ đăng bộ</h3>
                            <button onClick={handleCloseModal} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8">
                            {isPreschool ? (
                                /* PRESCHOOL FORM */
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">Năm học</label>
                                        <select className="w-full px-4 py-2.5 border border-slate-300 rounded-md bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                                            <option>2025-2026</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">Mã số đăng bộ</label>
                                        <div className="relative">
                                            <input 
                                                type="text" 
                                                value="mntestaisavaHS2526" 
                                                readOnly
                                                className="w-full px-4 py-2.5 border border-slate-300 rounded-md bg-slate-200 text-slate-600 focus:outline-none text-sm" 
                                            />
                                            <span className="absolute right-2 bottom-2 text-[10px] text-slate-400">18 / 200</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                /* K12 FORM */
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">Cấp học</label>
                                        <div className="flex flex-wrap gap-6">
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <div className="w-5 h-5 bg-slate-800 rounded text-white flex items-center justify-center">
                                                    <CheckSquare size={16} />
                                                </div>
                                                <span className="text-sm text-slate-700">Tiểu học</span>
                                            </label>
                                            <label className="flex items-center gap-2 cursor-pointer opacity-60">
                                                <div className="w-5 h-5 border border-slate-400 rounded"></div>
                                                <span className="text-sm text-slate-700">Trung học cơ sở</span>
                                            </label>
                                            <label className="flex items-center gap-2 cursor-pointer opacity-60">
                                                <div className="w-5 h-5 border border-slate-400 rounded"></div>
                                                <span className="text-sm text-slate-700">Trung học phổ thông</span>
                                            </label>
                                            <label className="flex items-center gap-2 cursor-pointer opacity-60">
                                                <div className="w-5 h-5 border border-slate-400 rounded"></div>
                                                <span className="text-sm text-slate-700">Giáo dục thường xuyên</span>
                                            </label>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Năm bắt đầu</label>
                                            <select className="w-full px-4 py-2.5 border border-slate-300 rounded-md bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                                                <option>2025</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Năm kết thúc</label>
                                            <div className="relative">
                                                <input 
                                                    type="text" 
                                                    value="2030" 
                                                    readOnly
                                                    className="w-full px-4 py-2.5 border border-slate-300 rounded-md bg-slate-200 text-slate-600 focus:outline-none text-sm" 
                                                />
                                                <span className="absolute right-2 bottom-2 text-[10px] text-slate-400">/ 200</span>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Khối lớp bắt đầu</label>
                                            <select className="w-full px-4 py-2.5 border border-slate-300 rounded-md bg-slate-200 text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                                                <option>Khối 01</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Mã số đăng bộ</label>
                                            <div className="relative">
                                                <input 
                                                    type="text" 
                                                    value="caccapaisavaHS2530" 
                                                    readOnly
                                                    className="w-full px-4 py-2.5 border border-slate-300 rounded-md bg-slate-200 text-slate-600 focus:outline-none text-sm" 
                                                />
                                                <span className="absolute right-2 bottom-2 text-[10px] text-slate-400">19 / 200</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div className="bg-slate-50 px-6 py-4 flex justify-end gap-3 border-t border-slate-200">
                             <button 
                                onClick={handleSave}
                                className="px-6 py-2 bg-[#5C54EA] hover:bg-indigo-700 text-white font-bold rounded shadow-sm transition-colors text-sm"
                             >
                                Lưu
                             </button>
                             <button 
                                onClick={handleCloseModal}
                                className="px-6 py-2 bg-[#1FBBA6] hover:bg-teal-600 text-white font-bold rounded shadow-sm transition-colors text-sm"
                             >
                                Đóng
                             </button>
                        </div>
                    </div>
                </div>
              )}

                {/* --- BOOK VIEW MODAL (For 'Xem sổ') --- */}
                {showBookModal && (
                    <div className="fixed inset-0 z-[60] flex flex-col bg-slate-200 animate-in fade-in duration-200 backdrop-blur-sm">
                        {/* Header */}
                        <div className="bg-[#5C54EA] text-white h-14 flex items-center justify-between px-4 shadow-md flex-shrink-0 z-10">
                            <h3 className="font-bold text-lg uppercase flex items-center gap-2">
                                <BookOpen size={20} />
                                Xem chi tiết sổ đăng bộ
                            </h3>
                            <div className="flex items-center gap-2">
                                <button className="flex items-center gap-2 bg-[#5C54EA] hover:bg-indigo-600 text-white px-4 py-1.5 rounded font-medium text-sm transition-colors border border-white/20">
                                    <Printer size={16} />
                                    Xuất file PDF
                                </button>
                                <button className="flex items-center gap-2 bg-[#5C54EA] hover:bg-indigo-600 text-white px-4 py-1.5 rounded font-medium text-sm transition-colors border border-white/20">
                                    <Download size={16} />
                                    Tải file XML
                                </button>
                                <button 
                                    onClick={() => setShowBookModal(false)}
                                    className="bg-[#1FBBA6] hover:bg-teal-600 text-white px-4 py-1.5 rounded font-bold text-sm transition-colors ml-2"
                                >
                                    Đóng
                                </button>
                            </div>
                        </div>

                        {/* Scrollable Content Area - Gray Background */}
                        <div className="flex-1 overflow-y-auto p-8 bg-slate-200/90 font-sans">
                             <div className="flex flex-col items-center space-y-8 pb-12">
                                 
                                 {/* PAGE 1: COVER (Portrait A4) */}
                                 <div className="w-[210mm] h-[297mm] bg-white shadow-2xl p-16 flex flex-col justify-between relative shrink-0 text-slate-900 font-sans">
                                    <div className="flex flex-col items-center">
                                        <h1 className="text-3xl font-bold uppercase mb-4 text-center tracking-wide mt-8 font-sans">SỞ GIÁO DỤC VÀ ĐÀO TẠO</h1>
                                        <h2 className="text-5xl font-bold uppercase mb-20 text-center tracking-wider font-sans">SỔ ĐĂNG BỘ</h2>
                                        
                                        <div className="space-y-8 text-center text-xl font-semibold font-sans">
                                            <p>TRƯỜNG: {isPreschool ? 'Mầm non AISAVA' : 'TH, THCS và THPT AISAVA'}</p>
                                            <p>Xã (Phường): {isPreschool ? 'Phường Hòa Bình' : 'Phường Hòa Bình'}</p>
                                            <p>Tỉnh (Thành phố): Thành phố Hồ Chí Minh</p>
                                            <p className="font-normal mt-8">Quyển sổ: {isPreschool ? 'mntestaisavaHS2526' : 'liencapaisavaHS2530'}</p>
                                            <p className="font-normal">Từ năm 2025 đến năm {isPreschool ? '2026' : '2030'}</p>
                                        </div>
                                    </div>

                                    <div className="mb-24 w-full flex justify-end pr-8">
                                        <div className="text-center font-bold text-lg font-sans">
                                            <p>HIỆU TRƯỞNG NHÀ TRƯỜNG</p>
                                        </div>
                                    </div>
                                 </div>

                                 {/* PAGE 2: STATISTICS (Portrait A4) */}
                                 <div className="w-[210mm] h-[297mm] bg-white shadow-2xl p-12 flex flex-col relative shrink-0 text-slate-900 font-sans">
                                      <div className="mt-8">
                                        <table className="w-full border-collapse border border-black text-sm font-sans">
                                            <thead>
                                                <tr>
                                                    <th colSpan={3} className="border border-black p-3 text-center uppercase font-bold bg-white text-base font-sans">
                                                        KÝ SỐ XÁC NHẬN DỮ LIỆU THEO TỪNG NĂM
                                                    </th>
                                                </tr>
                                                <tr>
                                                    <th className="border border-black p-3 text-center font-bold w-1/4 font-sans">NĂM HỌC</th>
                                                    <th className="border border-black p-3 text-center font-bold w-1/2 font-sans">THỐNG KÊ</th>
                                                    <th className="border border-black p-3 text-center font-bold font-sans">KÝ SỐ</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {isPreschool ? (
                                                    <tr>
                                                        <td className="border border-black p-4 text-center align-top h-64 text-base font-bold font-sans">2025-2026</td>
                                                        <td className="border border-black p-4 align-top text-left space-y-2 text-base font-sans">
                                                            <p>Tổng số học sinh đang học: 92</p>
                                                            <p>Tổng số học sinh chuyển đến: 2</p>
                                                            <p>Tổng số học sinh nghỉ học xin học lại: 0</p>
                                                            <p>Tổng số học sinh chuyển đi: 1</p>
                                                            <p>Tổng số học sinh thôi học: 8</p>
                                                        </td>
                                                        <td className="border border-black p-4 align-top"></td>
                                                    </tr>
                                                ) : (
                                                    // K12 Multi-year rows
                                                    [0, 1, 2, 3, 4].map((offset) => (
                                                        <tr key={offset}>
                                                            <td className="border border-black p-4 text-center align-middle h-28 text-sm font-sans">{2025 + offset}-{2026 + offset}</td>
                                                            <td className="border border-black p-4 align-middle text-left space-y-1 text-sm font-sans">
                                                                <p>Tổng số học sinh đang học: {offset === 0 ? 41 : 0}</p>
                                                                <p>Tổng số học sinh chuyển đến: 0</p>
                                                                <p>Tổng số học sinh nghỉ học xin học lại: 0</p>
                                                                <p>Tổng số học sinh chuyển đi: 0</p>
                                                                <p>Tổng số học sinh thôi học: 0</p>
                                                            </td>
                                                            <td className="border border-black p-4 align-middle"></td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                      </div>
                                 </div>

                                 {/* PAGE 3: STUDENT LIST (Landscape A4) */}
                                 <div className="w-[297mm] h-[210mm] bg-white shadow-2xl p-8 flex flex-col relative shrink-0 text-slate-900 font-sans overflow-hidden">
                                      <div className="border border-black text-center font-bold p-2 border-b-0 uppercase text-base font-sans">
                                        NIÊN KHÓA: 2025 - {isPreschool ? '2026' : '2030'}
                                      </div>
                                      
                                      {isPreschool ? (
                                          // Preschool Table
                                          <table className="w-full border-collapse border border-black text-[11px] font-sans">
                                              <thead>
                                                  <tr>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-10 font-sans">STT</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-24 font-sans">Mã số đăng bộ</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-32 font-sans">Thông tin học sinh</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-16 font-sans">Đối tượng<br/>chính sách</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-24 font-sans">Chỗ ở hiện tại</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-48 font-sans">Họ và tên cha, mẹ, Nghề nghiệp<br/>(hay người giám hộ)</th>
                                                      <th colSpan={2} className="border border-black p-1 text-center font-sans">Vào trường</th>
                                                      <th colSpan={2} className="border border-black p-1 text-center font-sans">Ra trường</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-20 font-sans">Chứng nhận hoàn<br/>thành chương trình<br/>mầm non</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-16 font-sans">Số hiệu</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-16 font-sans">Ngày cấp</th>
                                                  </tr>
                                                  <tr>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Lớp</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Nhóm tuổi</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Lớp</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Nhóm tuổi</th>
                                                  </tr>
                                              </thead>
                                              <tbody>
                                                  {bookContentData.map((row: any, index) => (
                                                      <tr key={index}>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.stt}</td>
                                                          <td className="border border-black p-2 text-left align-top font-medium font-sans">{row.id}</td>
                                                          <td className="border border-black p-2 text-left align-top space-y-1 font-sans">
                                                              <p className="font-bold uppercase">{row.name}</p>
                                                              <p>Giới tính: {row.gender}</p>
                                                              <p>Ngày sinh: {row.dob}</p>
                                                              <p>Nơi sinh: {row.pob}</p>
                                                              <p>Dân tộc: {row.nation}</p>
                                                          </td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.policy || ''}</td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.address}</td>
                                                          <td className="border border-black p-2 text-left align-top space-y-2 font-sans">
                                                              <div>
                                                                  <p className="font-medium">Họ tên cha: {row.father.name}</p>
                                                                  <p>Nghề nghiệp: {row.father.job}</p>
                                                              </div>
                                                              <div>
                                                                  <p className="font-medium">Họ tên mẹ: {row.mother.name}</p>
                                                                  <p>Nghề nghiệp: {row.mother.job}</p>
                                                              </div>
                                                          </td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.in.cls}</td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.in.group}</td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                      </tr>
                                                  ))}
                                              </tbody>
                                          </table>
                                      ) : (
                                          // K12 Table
                                          <table className="w-full border-collapse border border-black text-[11px] font-sans">
                                              <thead>
                                                  <tr>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-10 font-sans">STT</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-24 font-sans">Mã số đăng bộ</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-32 font-sans">Thông tin học sinh</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-16 font-sans">Đối tượng<br/>chính sách</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-24 font-sans">Chỗ ở hiện tại</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-48 font-sans">Họ và tên cha, mẹ, Nghề nghiệp<br/>(hay người giám hộ)</th>
                                                      <th colSpan={3} className="border border-black p-1 text-center font-sans">Vào trường</th>
                                                      <th colSpan={3} className="border border-black p-1 text-center font-sans">Ra trường</th>
                                                      <th rowSpan={2} className="border border-black p-1 text-center w-24 font-sans">Năng lực đặc biệt<br/>Học sinh giỏi môn, cấp quận (huyện), tỉnh hay quốc gia<br/>Được khen thưởng</th>
                                                      <th colSpan={3} className="border border-black p-1 text-center font-sans">Được cấp bằng</th>
                                                  </tr>
                                                  <tr>
                                                      <th className="border border-black p-1 text-center w-12 font-sans">Năm học</th>
                                                      <th className="border border-black p-1 text-center w-10 font-sans">Lớp</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Lý do</th>
                                                      <th className="border border-black p-1 text-center w-12 font-sans">Năm học</th>
                                                      <th className="border border-black p-1 text-center w-10 font-sans">Lớp</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Lý do</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Xếp loại tốt nghiệp</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Số hiệu bằng</th>
                                                      <th className="border border-black p-1 text-center w-16 font-sans">Ngày cấp</th>
                                                  </tr>
                                              </thead>
                                              <tbody>
                                                  {bookContentData.map((row: any, index) => (
                                                      <tr key={index}>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.stt}</td>
                                                          <td className="border border-black p-2 text-left align-top font-medium font-sans">{row.id}</td>
                                                          <td className="border border-black p-2 text-left align-top space-y-1 font-sans">
                                                              <p className="font-bold uppercase">{row.name}</p>
                                                              <p>Giới tính: {row.gender}</p>
                                                              <p>Ngày sinh: {row.dob}</p>
                                                              <p>Nơi sinh: {row.pob}</p>
                                                              <p>Dân tộc: {row.nation}</p>
                                                              <p>Dân tộc: 01</p>
                                                          </td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.policy || ''}</td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.address}</td>
                                                          <td className="border border-black p-2 text-left align-top space-y-2 font-sans">
                                                              <div>
                                                                  <p className="font-medium">Họ tên cha: {row.father.name}</p>
                                                                  <p>Nghề nghiệp: {row.father.job}</p>
                                                              </div>
                                                              <div>
                                                                  <p className="font-medium">Họ tên mẹ: {row.mother.name}</p>
                                                                  <p>Nghề nghiệp: {row.mother.job}</p>
                                                              </div>
                                                          </td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.in.year}</td>
                                                          <td className="border border-black p-2 text-center align-top font-sans">{row.in.cls}</td>
                                                          <td className="border border-black p-2 text-center align-top font-sans text-[10px]">{row.in.reason}</td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                          <td className="border border-black p-2 text-center align-top font-sans"></td>
                                                      </tr>
                                                  ))}
                                              </tbody>
                                          </table>
                                      )}
                                 </div>
                             </div>
                        </div>
                    </div>
                )}

            </main>
          </div>
        )}
      </div>
    </div>
  );
};
