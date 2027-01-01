import { Compass, Lock } from 'lucide-react';
import type { HighSchool, StepId } from '../types/edu';

interface FooterProps {
  schools: HighSchool[];
  unlockedSteps: Record<StepId, boolean>;
  onNavigate: (step: StepId) => void;
}

const FEATURED_SCHOOL_CODES = ['THPT001', 'THPT002', 'THPT003', 'THPT004', 'THPT016', 'THPT005'];

const QUICK_LINKS: Array<{ id: StepId; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'school', label: 'Chọn trường THPT' },
  { id: 'holland', label: 'Khám phá Holland' },
  { id: 'wishes', label: 'Chọn nguyện vọng đại học' },
  { id: 'result', label: 'Xem kết quả tư vấn' },
];

export function Footer({ schools, unlockedSteps, onNavigate }: FooterProps) {
  const featuredSchools = FEATURED_SCHOOL_CODES.map((code) =>
    schools.find((s) => s.maTruong === code)
  ).filter((s): s is HighSchool => Boolean(s));

  const displaySchools = featuredSchools.length > 0 ? featuredSchools : schools.slice(0, 6);

  return (
    <footer className="bg-[#0F172A] text-slate-300 mt-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Col 1: Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 rounded-full bg-[#1D63ED] text-white flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[15px] font-bold text-white leading-tight">EduGuide AI</div>
              <div className="text-[11px] text-slate-400">Hướng nghiệp thông minh</div>
            </div>
          </div>
          <p className="text-[13px] text-slate-400 leading-relaxed max-w-sm">
            Đồng hành cùng học sinh trúng tuyển lớp 10 TP. Đà Nẵng lựa chọn tổ hợp môn học theo
            Chương trình GDPT 2018, kết nối sở thích nghề nghiệp Holland và nguyện vọng đại học.
          </p>
        </div>

        {/* Col 2: Quick nav */}
        <div>
          <h3 className="text-[12px] font-bold text-white tracking-wider mb-3">
            ĐIỀU HƯỚNG NHANH
          </h3>
          <ul className="space-y-2 text-[13px]">
            {QUICK_LINKS.map((item) => {
              const unlocked = unlockedSteps[item.id];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && onNavigate(item.id)}
                    className={`flex items-center gap-1.5 transition-colors ${
                      unlocked
                        ? 'text-slate-300 hover:text-white cursor-pointer'
                        : 'text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {!unlocked && <Lock className="w-3 h-3 shrink-0" />}
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Col 3: Featured high schools */}
        <div>
          <h3 className="text-[12px] font-bold text-white tracking-wider mb-3">
            CÁC TRƯỜNG THPT TIÊU BIỂU
          </h3>
          <ul className="space-y-2 text-[13px] text-slate-400">
            {displaySchools.map((school) => (
              <li key={school.maTruong} className="truncate">
                {school.website ? (
                  <a
                    href={school.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {school.tenTruong}
                  </a>
                ) : (
                  <span>{school.tenTruong}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-slate-500">
          <span>© {new Date().getFullYear()} EduGuide AI – Hướng nghiệp thông minh</span>
          <span>Dành cho học sinh lớp 10 TP. Đà Nẵng • Chương trình GDPT 2018</span>
        </div>
      </div>
    </footer>
  );
}
