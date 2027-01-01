import { FormEvent, useState } from 'react';
import { ArrowRight, Bot, ShieldCheck } from 'lucide-react';

interface PageHomeProps {
  studentName: string;
  onStart: (name: string) => void;
}

export function PageHome({ studentName, onStart }: PageHomeProps) {
  const [nameInput, setNameInput] = useState(studentName);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setError('Vui lòng nhập họ và tên của bạn để bắt đầu tư vấn.');
      return;
    }
    setError('');
    onStart(cleaned);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D63ED] text-[12px] font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-[#1D63ED] shrink-0" />
            <span>Chương trình GDPT 2018 • Dành cho tân học sinh lớp 10 Đà Nẵng</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Chọn đúng tổ hợp – Vững bước tương lai
          </h1>

          <p className="text-[15px] text-slate-600 leading-relaxed mb-6 max-w-xl">
            Khám phá nhóm tính cách nghề nghiệp Holland (108 câu chuẩn), kết hợp năng lực học tập
            bậc THCS và nguyện vọng đại học thực tế để tìm ra tổ hợp môn học lớp 10 phù hợp nhất
            tại trường THPT bạn trúng tuyển ở Đà Nẵng.
          </p>

          {/* Assistant Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#1D63ED] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#1D63ED] tracking-wider mb-0.5">
                  TRỢ LÝ EDUGUIDE AI
                </div>
                <p className="text-[14px] text-slate-700 font-medium leading-snug">
                  Chào bạn! Bạn tên gì để EduGuide AI cùng đồng hành và tư vấn nhé?
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Nhập tên của bạn (ví dụ: Nguyễn Minh Anh)..."
                  aria-label="Họ và tên học sinh"
                  className="flex-1 min-w-0 h-11 px-4 rounded-xl border border-slate-300 bg-slate-50/70 text-[14px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1D63ED] focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-xl bg-[#1D63ED] hover:bg-[#1552cc] text-white font-semibold text-[14px] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Bắt đầu tư vấn</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {error && (
                <p className="text-[12.5px] font-medium text-red-600 pl-1" role="alert">
                  {error}
                </p>
              )}
            </form>

            <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Dữ liệu thực tế 21 trường THPT Đà Nẵng
              </span>
              <span>•</span>
              <span>108 câu trắc nghiệm Holland</span>
              <span>•</span>
              <span>Hơn 6.600 dòng xét tuyển ĐH</span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-6 flex">
          <div className="relative w-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-slate-900">
            <img
              src="/src/assets/images/hero_danang_students_1798795099841.jpg"
              alt="Học sinh THPT tại TP Đà Nẵng trao đổi và định hướng tương lai"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-[19px] sm:text-[21px] font-bold leading-snug mb-1">
                Học sinh THPT tại TP Đà Nẵng
              </p>
              <p className="text-[13.5px] text-slate-200 font-medium">
                Trao đổi &amp; định hướng tương lai vững chắc
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
