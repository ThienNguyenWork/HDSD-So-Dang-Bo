import React, { useState } from 'react';
import { EducationLevel } from './types';
import { TabSwitcher } from './components/TabSwitcher';
import { TimelineStep } from './components/TimelineStep';
import { Step1Content, Step2Content, Step3Content } from './components/ContentBlocks';
import { InterfacePreviewPage } from './components/InterfacePreviewPage';
import { BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<EducationLevel>(EducationLevel.PRESCHOOL);
  const [showPreviewPage, setShowPreviewPage] = useState(false);
  const [currentStepId, setCurrentStepId] = useState<string>('');

  const handleShowPreview = (stepId: string) => {
    // Allow preview for 1.1, 1.2, 1.3, 2.1, 2.2, 3.1, and 3.2
    if (['1.1', '1.2', '1.3', '2.1', '2.2', '3.1', '3.2'].includes(stepId)) {
        setCurrentStepId(stepId);
        setShowPreviewPage(true);
        window.scrollTo(0, 0); // Ensure we start at the top of the new "page"
    }
  };

  const handleBackFromPreview = () => {
    setShowPreviewPage(false);
    setCurrentStepId('');
  };

  // If Preview Page is active, render ONLY that component (simulating a new page route)
  if (showPreviewPage) {
    return (
      <InterfacePreviewPage 
        onBack={handleBackFromPreview}
        educationLevel={activeTab}
        stepId={currentStepId}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-blue-600 text-white pt-12 pb-24 px-4 shadow-lg">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-4 opacity-90">
            <BookOpen size={48} strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            QUY TRÌNH THỰC HIỆN SỔ ĐĂNG BỘ
          </h1>
          <p className="text-blue-100 max-w-lg mx-auto">
            Hướng dẫn chi tiết từng bước thực hiện nghiệp vụ quản lý sổ đăng bộ điện tử trên hệ thống.
          </p>
        </div>
      </header>

      {/* Main Content Container - Negative margin to pull up over header */}
      <main className="max-w-3xl mx-auto px-4 -mt-12 relative z-10">
        
        {/* Tabs */}
        <TabSwitcher activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Content Wrapper */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-slate-100">
            
            {/* Dynamic Title based on Tab */}
            <div className="mb-10 text-center border-b border-slate-100 pb-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 mb-2 uppercase tracking-wide">
                    {activeTab === EducationLevel.PRESCHOOL ? 'Khối Mầm Non' : 'Khối Các Cấp'}
                </span>
                <h2 className="text-2xl font-bold text-slate-800">
                    {activeTab === EducationLevel.PRESCHOOL 
                        ? 'Hướng Dẫn Nghiệp Vụ Mầm Non' 
                        : 'Hướng Dẫn Nghiệp Vụ Các Cấp'
                    }
                </h2>
            </div>

            {/* Steps Timeline */}
            <div className="pl-2 pr-2">
                
                {/* Step 1 */}
                <TimelineStep 
                    stepNumber={1} 
                    title="LIÊN KẾT CSDL NGÀNH"
                >
                    <Step1Content />
                </TimelineStep>

                {/* Step 2 */}
                <TimelineStep 
                    stepNumber={2} 
                    title="HƯỚNG DẪN PHÂN QUYỀN"
                >
                    <Step2Content />
                </TimelineStep>

                {/* Step 3 */}
                <TimelineStep 
                    stepNumber={3} 
                    title="BẮT ĐẦU SỬ DỤNG SỔ ĐĂNG BỘ"
                    isLast={true}
                >
                    <Step3Content activeTab={activeTab} onShowPreview={handleShowPreview} />
                </TimelineStep>

            </div>

            {/* Footer Note */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                 <p className="text-slate-400 text-sm italic">
                    Hệ thống tự động đồng bộ dữ liệu sau mỗi thao tác lưu.
                 </p>
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;