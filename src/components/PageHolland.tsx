import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Compass,
  Info,
  Sparkles,
} from 'lucide-react';
import type {
  HollandCareerGroup,
  HollandQuestion,
  RiasecCode,
} from '../types/edu';
import {
  RIASEC_META,
  RIASEC_ORDER,
  THCS_STRENGTH_SUBJECTS,
  calculateRiasecScores,
} from '../utils/matching';

export type HollandPhase = 'intro' | 'quiz' | 'result';

interface PageHollandProps {
  studentName: string;
  questions: HollandQuestion[];
  careerMap: Record<RiasecCode, HollandCareerGroup>;
  phase: HollandPhase;
  checkedIds: Set<string>;
  strengths: string[];
  onChangePhase: (phase: HollandPhase) => void;
  onToggleQuestion: (id: string) => void;
  onToggleStrength: (subject: string) => void;
  onContinue: () => void;
}

export function PageHolland({
  studentName,
  questions,
  careerMap,
  phase,
  checkedIds,
  strengths,
  onChangePhase,
  onToggleQuestion,
  onToggleStrength,
  onContinue,
}: PageHollandProps) {
  const [activeGroup, setActiveGroup] = useState<RiasecCode>('R');

  const groupedQuestions = useMemo(() => {
    const map: Record<RiasecCode, HollandQuestion[]> = {
      R: [],
      I: [],
      A: [],
      S: [],
      E: [],
      C: [],
    };
    for (const q of questions) {
      map[q.nhom].push(q);
    }
    return map;
  }, [questions]);

  const scoreSummary = useMemo(
    () => calculateRiasecScores(questions, checkedIds),
    [questions, checkedIds]
  );

  // Screen 3a: Intro & Instructions
  if (phase === 'intro') {
    return (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <p className="text-[12px] font-semibold text-[#1D63ED] mb-1.5">
            Bước 3 / 5 • Khám phá Holland &amp; Tự đánh giá năng lực
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Khám phá sở thích nghề nghiệp Holland (RIASEC)
          </h1>
          <p className="text-[14.5px] text-slate-600 leading-relaxed max-w-2xl mb-6">
            Chào {studentName}! Bài trắc nghiệm gồm <strong>{questions.length || 108} câu</strong>{' '}
            chia đều cho 6 nhóm sở thích <strong>R – I – A – S – E – C</strong>. Hãy tích chọn tất
            cả những mô tả đúng với bản thân em.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#1D63ED] font-bold text-[14px] flex items-center justify-center mb-2.5">
                1
              </div>
              <h2 className="text-[14px] font-bold text-slate-900 mb-1">
                Tích chọn sở thích thật lòng
              </h2>
              <p className="text-[12.5px] text-slate-600 leading-relaxed">
                Không có đáp án đúng hay sai. Chỉ cần tích chọn những ý em thấy đúng với tính cách
                và hoạt động mình yêu thích.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#1D63ED] font-bold text-[14px] flex items-center justify-center mb-2.5">
                2
              </div>
              <h2 className="text-[14px] font-bold text-slate-900 mb-1">
                Xác định mã Holland 3 chữ cái
              </h2>
              <p className="text-[12.5px] text-slate-600 leading-relaxed">
                Hệ thống tổng hợp điểm của cả 6 nhóm, tìm ra Top 3 nhóm nổi trội nhất và gợi ý danh
                sách ngành nghề tương ứng.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#1D63ED] font-bold text-[14px] flex items-center justify-center mb-2.5">
                3
              </div>
              <h2 className="text-[14px] font-bold text-slate-900 mb-1">
                Chọn môn thế mạnh bậc THCS
              </h2>
              <p className="text-[12.5px] text-slate-600 leading-relaxed">
                Đánh dấu những môn em học tốt ở cấp 2 để chiếm 25% trọng số khi đề xuất tổ hợp môn
                học THPT.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
            <div className="flex items-center gap-2 text-[13px] text-slate-500">
              <ClipboardList className="w-4 h-4 text-[#1D63ED] shrink-0" />
              <span className="tabular-nums">
                Nguồn câu hỏi: <strong>BO_108_CAU_HOI</strong> ({questions.length} câu thực tế)
              </span>
            </div>
            <button
              type="button"
              onClick={() => onChangePhase('quiz')}
              className="h-11 px-6 rounded-xl bg-[#1D63ED] hover:bg-[#1552cc] text-white font-semibold text-[14px] inline-flex items-center gap-2 whitespace-nowrap shadow-sm transition-colors cursor-pointer"
            >
              <span>Bắt đầu tích chọn sở thích (108 câu)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Screen 3b: 108-question quiz across 6 RIASEC groups
  if (phase === 'quiz') {
    const canFinish = checkedIds.size >= 1;
    const scrollToGroup = (code: RiasecCode) => {
      setActiveGroup(code);
      const el = document.getElementById(`holland-group-${code}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 128;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
          <div>
            <button
              type="button"
              onClick={() => onChangePhase('intro')}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-500 hover:text-slate-800 mb-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Xem lại hướng dẫn
            </button>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Tích chọn sở thích cá nhân ({questions.length} câu Holland)
            </h1>
          </div>
          <div className="text-[13px] font-semibold text-[#1D63ED] bg-blue-50 border border-blue-200 px-3.5 py-2 rounded-xl tabular-nums shrink-0">
            Đã chọn: {checkedIds.size} / {questions.length} câu
          </div>
        </div>

        {/* Sticky Group Navigation Bar */}
        <div className="sticky top-16 z-30 bg-[#F8FAFC]/95 backdrop-blur-sm py-2.5 mb-5 border-b border-slate-200/80">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {RIASEC_ORDER.map((code) => {
                const groupQs = groupedQuestions[code];
                const count = groupQs.filter((q) => checkedIds.has(q.maCauHoi)).length;
                const isActive = activeGroup === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => scrollToGroup(code)}
                    className={`px-3 py-1.5 rounded-xl text-[12.5px] font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer tabular-nums ${
                      isActive
                        ? 'bg-[#1D63ED] text-white border-[#1D63ED]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    {code} – {RIASEC_META[code].shortName} ({count}/{groupQs.length})
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!canFinish}
              onClick={() => onChangePhase('result')}
              className={`h-9 px-4 rounded-xl text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                canFinish
                  ? 'bg-[#1D63ED] hover:bg-[#1552cc] text-white shadow-sm cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Xem kết quả Holland</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* All 6 Groups (each 18 questions in 3-col grid) */}
        <div className="space-y-6">
          {RIASEC_ORDER.map((code) => {
            const meta = RIASEC_META[code];
            const groupQs = groupedQuestions[code];
            const count = groupQs.filter((q) => checkedIds.has(q.maCauHoi)).length;

            return (
              <div
                key={code}
                id={`holland-group-${code}`}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl text-white font-extrabold text-[17px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: meta.color }}
                    >
                      {code}
                    </div>
                    <div>
                      <h2 className="text-[16px] font-bold text-slate-900">
                        Nhóm {code} – {meta.name}
                      </h2>
                      <p className="text-[12.5px] text-slate-500">{meta.description}</p>
                    </div>
                  </div>
                  <div className="text-[12.5px] font-semibold text-slate-600 tabular-nums shrink-0">
                    Đã tích: <strong className="text-slate-900">{count}</strong>/{groupQs.length}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {groupQs.map((q) => {
                    const checked = checkedIds.has(q.maCauHoi);
                    return (
                      <label
                        key={q.maCauHoi}
                        className={`flex items-start gap-2.5 p-3 rounded-xl border text-[13px] leading-snug cursor-pointer transition-all select-none ${
                          checked
                            ? 'bg-blue-50/80 border-[#1D63ED] text-slate-900 font-medium'
                            : 'bg-slate-50/50 border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleQuestion(q.maCauHoi)}
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#1D63ED] border-[#1D63ED] text-white'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="font-mono text-[11px] text-slate-400 mr-1.5">
                            {q.maCauHoi}
                          </span>
                          {q.noiDung}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Finish Bar */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[13.5px] text-slate-600 tabular-nums">
            Bạn đã chọn <strong className="text-[#1D63ED]">{checkedIds.size}</strong> /{' '}
            {questions.length} câu.
            {!canFinish && ' Hãy tích chọn ít nhất 1 câu để xem kết quả.'}
          </p>
          <button
            type="button"
            disabled={!canFinish}
            onClick={() => onChangePhase('result')}
            className={`h-11 px-6 rounded-xl font-semibold text-[14px] inline-flex items-center gap-2 whitespace-nowrap transition-colors ${
              canFinish
                ? 'bg-[#1D63ED] hover:bg-[#1552cc] text-white shadow-sm cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Hoàn thành &amp; xem kết quả Holland</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    );
  }

  // Screen 3c: Holland Result + Top 3 Careers + THCS Strength Subjects
  const { top3, code: hollandCode, totalChecked } = scoreSummary;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-6">
      {/* Blue Gradient Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1D63ED] via-[#2563EB] to-[#1E40AF] text-white p-6 sm:p-7 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold tracking-wider text-blue-100 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>KẾT QUẢ TRẮC NGHIỆM SỞ THÍCH HOLLAND</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1.5">
            Mã Holland của bạn: <span className="font-mono">{hollandCode}</span>
          </h1>
          <p className="text-[13.5px] text-blue-100 tabular-nums">
            Tổng điểm toàn bài: <strong className="text-white">{totalChecked}</strong>/
            {questions.length} câu đã chọn
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {top3.map((item) => (
            <div
              key={item.code}
              className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-white text-slate-900 shadow-sm flex flex-col items-center justify-center p-2"
            >
              <span className="text-[11px] font-semibold text-slate-500 leading-none mb-1">
                Top {item.rank}
              </span>
              <span
                className="text-2xl sm:text-3xl font-extrabold leading-none"
                style={{ color: RIASEC_META[item.code].color }}
              >
                {item.code}
              </span>
              <span className="text-[10.5px] font-medium text-slate-500 tabular-nums mt-1">
                {item.score}/{item.total}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Top 3 Prominent Groups & Individual Suggested Careers */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <h2 className="text-[18px] font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#1D63ED]" />
            <span>Top 3 nhóm nổi trội &amp; Ngành nghề gợi ý</span>
          </h2>
          <button
            type="button"
            onClick={() => onChangePhase('quiz')}
            className="text-[13px] font-semibold text-[#1D63ED] hover:underline cursor-pointer"
          >
            ← Làm lại / chỉnh sửa bài trắc nghiệm
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {top3.map((item) => {
            const meta = RIASEC_META[item.code];
            const careerGroup = careerMap[item.code];
            const careers = careerGroup?.careers || meta.fallbackCareers;
            return (
              <div
                key={item.code}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-10 h-10 rounded-xl text-white font-extrabold text-[17px] flex items-center justify-center shrink-0"
                        style={{ backgroundColor: meta.color }}
                      >
                        {item.code}
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                          Top {item.rank} • {item.score}/{item.total} điểm ({item.percent}%)
                        </div>
                        <h3 className="text-[15.5px] font-bold text-slate-900 leading-tight">
                          {meta.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed mb-3">
                    {meta.description}
                  </p>
                  <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.max(4, item.percent)}%`,
                        backgroundColor: meta.color,
                      }}
                    />
                  </div>
                </div>

                {/* Individual careers from TRA_CUU_NGANH_NGHE for this group */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[11.5px] font-bold text-slate-500 mb-2">
                    Ngành nghề gợi ý cho nhóm {item.code}:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {careers.map((career) => (
                      <span
                        key={`${item.code}-${career}`}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[12px] font-medium border border-slate-200/70"
                      >
                        {career}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reference Notice Box */}
      <div className="rounded-2xl bg-blue-50 border border-blue-200/80 p-4 flex items-start gap-3 text-[13px] text-blue-900">
        <Info className="w-5 h-5 text-[#1D63ED] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Lưu ý tham khảo:</strong> Kết quả trắc nghiệm Holland chiếm{' '}
          <strong>15% trọng số</strong> khi đề xuất tổ hợp môn THPT, giúp em hiểu thêm xu hướng sở
          thích nghề nghiệp. Em vẫn nên kết hợp cùng năng lực học tập thực tế (25%) và định hướng
          nguyện vọng đại học (60%) ở bước tiếp theo.
        </p>
      </div>

      {/* THCS Strength Subjects Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-[17px] font-bold text-slate-900">
              Tự đánh giá năng lực bản thân – Những môn học em có thế mạnh ở bậc THCS
            </h2>
            <p className="text-[13px] text-slate-600 mt-0.5">
              Chọn những môn học em học tốt hoặc tự tin nhất ở cấp THCS để duy trì động lực học tập
              ở bậc THPT (chiếm 25% trọng số khi đề xuất tổ hợp)
            </p>
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-[#1D63ED] text-[13px] font-semibold whitespace-nowrap shrink-0 tabular-nums self-start md:self-center">
            Đã chọn: {strengths.length} môn sở trường
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {THCS_STRENGTH_SUBJECTS.map((subject) => {
            const active = strengths.includes(subject);
            return (
              <button
                key={subject}
                type="button"
                onClick={() => onToggleStrength(subject)}
                className={`h-12 px-3.5 rounded-xl border text-[13.5px] font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-50 border-[#1D63ED] text-[#1D63ED] shadow-xs'
                    : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-white'
                }`}
              >
                <span className="truncate">{subject}</span>
                {active ? (
                  <CheckCircle2 className="w-4 h-4 text-[#1D63ED] shrink-0" />
                ) : (
                  <span className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12.5px] text-slate-500">
            Môn <em>Giáo dục công dân</em> tự động ánh xạ sang{' '}
            <em>Giáo dục kinh tế và pháp luật</em>; <em>Tiếng Anh</em> ánh xạ sang{' '}
            <em>Ngoại ngữ</em> khi chấm điểm tổ hợp THPT.
          </p>
          <button
            type="button"
            onClick={onContinue}
            className="h-11 px-6 rounded-xl bg-[#1D63ED] hover:bg-[#1552cc] text-white font-semibold text-[14px] inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors cursor-pointer"
          >
            <span>Tiếp tục: Chọn nguyện vọng đại học</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
