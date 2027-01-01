import { Compass, Lock } from 'lucide-react';
import type { StepId } from '../types/edu';

interface HeaderProps {
  currentStep: StepId;
  unlockedSteps: Record<StepId, boolean>;
  onNavigate: (step: StepId) => void;
}

const NAV_ITEMS: Array<{ id: StepId; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'school', label: 'Chọn trường THPT' },
  { id: 'holland', label: 'Khám phá Holland' },
  { id: 'wishes', label: 'Chọn nguyện vọng đại học' },
  { id: 'result', label: 'Xem kết quả tư vấn' },
];

export function Header({ currentStep, unlockedSteps, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full bg-[#1D63ED] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1552cc] transition-colors shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="text-[15px] font-bold text-slate-900 tracking-tight whitespace-nowrap">
              EduGuide AI
            </div>
            <div className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
              Hướng nghiệp thông minh
            </div>
          </div>
        </button>

        <nav
          aria-label="Quy trình tư vấn"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentStep === item.id;
            const isUnlocked = unlockedSteps[item.id];
            return (
              <button
                key={item.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && onNavigate(item.id)}
                title={!isUnlocked ? 'Hoàn thành bước trước để mở khóa' : item.label}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 border ${
                  isActive
                    ? 'bg-blue-50 text-[#1D63ED] border-blue-200 shadow-xs font-semibold cursor-pointer'
                    : isUnlocked
                    ? 'bg-transparent text-slate-600 border-transparent hover:bg-slate-100 hover:text-slate-900 cursor-pointer'
                    : 'bg-transparent text-slate-400 border-transparent cursor-not-allowed opacity-80'
                }`}
              >
                {!isUnlocked && <Lock className="w-3 h-3 shrink-0" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
