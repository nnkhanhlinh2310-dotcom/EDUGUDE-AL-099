import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  GraduationCap,
  Info,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import type {
  HighSchool,
  ResolvedWish,
  RiasecScoreItem,
  SavePayload,
  ThptCombo,
} from '../types/edu';
import {
  MANDATORY_THPT_SUBJECTS,
  buildExamPlan,
  evaluateWishesAgainstExam,
  scoreThptCombinations,
} from '../utils/matching';
import { saveResultToSheets } from '../utils/sheets';

interface PageResultProps {
  studentName: string;
  selectedSchool: HighSchool;
  schoolCombos: ThptCombo[];
  hollandCode: string;
  top3Riasec: RiasecScoreItem[];
  thcsStrengths: string[];
  resolvedWishes: ResolvedWish[];
}

export function PageResult({
  studentName,
  selectedSchool,
  schoolCombos,
  hollandCode,
  top3Riasec,
  thcsStrengths,
  resolvedWishes,
}: PageResultProps) {
  const scoredCombos = useMemo(
    () => scoreThptCombinations(schoolCombos, resolvedWishes, thcsStrengths, top3Riasec),
    [schoolCombos, resolvedWishes, thcsStrengths, top3Riasec]
  );

  const top3Combos = scoredCombos.slice(0, 3);
  const isSpecialSchool =
    selectedSchool.maTruong === 'THPT016' || scoredCombos.length === 0;

  const [activeComboCode, setActiveComboCode] = useState<string>('');

  useEffect(() => {
    setActiveComboCode(top3Combos[0]?.combo.maToHop || '');
  }, [selectedSchool.maTruong, top3Combos[0]?.combo.maToHop]);

  const activeScored =
    top3Combos.find((item) => item.combo.maToHop === activeComboCode) || top3Combos[0] || null;

  const examPlan = useMemo(
    () => buildExamPlan(activeScored?.combo || null, resolvedWishes, thcsStrengths),
    [activeScored?.combo, resolvedWishes, thcsStrengths]
  );

  const wishEvaluations = useMemo(
    () => evaluateWishesAgainstExam(resolvedWishes, examPlan.allFour),
    [resolvedWishes, examPlan.allFour]
  );

  // Build exact Top 1 payload & automatically POST once per unique profile state
  const top1ExamPlan = useMemo(
    () => buildExamPlan(top3Combos[0]?.combo || null, resolvedWishes, thcsStrengths),
    [top3Combos, resolvedWishes, thcsStrengths]
  );

  const lastSentSignature = useRef<string>('');

  useEffect(() => {
    const nv1 = resolvedWishes[0];
    if (!studentName || !selectedSchool || !nv1) return;

    const payload: SavePayload = {
      hoTen: studentName,
      maTruongTHPT: selectedSchool.maTruong,
      tenTruongTHPT: selectedSchool.tenTruong,
      maHolland: hollandCode,
      nv1: {
        maTruongDH: nv1.maTruongDH,
        maNganh: nv1.maNganh,
        tinhThanh: nv1.tinhThanh,
      },
      toHopTop1:
        top3Combos[0]?.combo.maToHop ||
        (selectedSchool.maTruong === 'THPT016' ? 'LOP_CHUYEN' : ''),
      monTheManh: thcsStrengths,
      nguyenVong: resolvedWishes.map((w) => ({
        thuTu: w.order,
        maTruongDH: w.maTruongDH,
        tenTruongDH: w.tenTruongDH,
        maNganh: w.maNganh,
        tenNganh: w.tenNganh,
        tinhThanh: w.tinhThanh,
      })),
      bonMonThi: top1ExamPlan.allFour,
    };

    const sig = JSON.stringify(payload);
    if (lastSentSignature.current === sig) return;
    lastSentSignature.current = sig;

    void saveResultToSheets(payload);
  }, [
    studentName,
    selectedSchool,
    hollandCode,
    resolvedWishes,
    top3Combos,
    thcsStrengths,
    top1ExamPlan.allFour,
  ]);

  const rankLabels = ['Top 1: Phù hợp nhất', 'Top 2: Thay thế', 'Top 3: Dự phòng'];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-7">
      {/* SECTION 1: Profile Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1D63ED] via-[#2563EB] to-[#1E40AF] text-white p-6 sm:p-7 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="min-w-0">
          <div className="text-[11.5px] font-bold tracking-wider text-blue-100 mb-1.5">
            KẾT QUẢ TƯ VẤN CHỌN TỔ HỢP MÔN HỌC LỚP 10
          </div>
          <h1 className="text-2xl sm:text-[30px] font-extrabold tracking-tight leading-tight mb-1">
            Hồ sơ tư vấn: {studentName}
          </h1>
          <p className="text-[14px] text-blue-100">
            Trường: <strong className="text-white">{selectedSchool.tenTruong}</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="px-4 py-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 min-w-[140px]">
            <div className="text-[10.5px] font-bold tracking-wider text-blue-100 mb-0.5">
              NHÓM HOLLAND
            </div>
            <div className="text-xl font-extrabold font-mono tracking-wide">{hollandCode}</div>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 min-w-[140px]">
            <div className="text-[10.5px] font-bold tracking-wider text-blue-100 mb-0.5">
              NGUYỆN VỌNG
            </div>
            <div className="text-xl font-extrabold tabular-nums">
              {resolvedWishes.length} ngành
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Top 3 THPT Combinations (3 horizontal columns) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-[19px] font-bold text-slate-900">
            Tổ hợp môn học tại trường {selectedSchool.tenTruong}
          </h2>
          {!isSpecialSchool && (
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1D63ED] text-[12px] font-bold whitespace-nowrap">
              TOP {top3Combos.length} Tổ hợp đề xuất
            </span>
          )}
        </div>

        {isSpecialSchool ? (
          <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-slate-900 mb-1.5">
                Hướng dẫn chọn môn học tại {selectedSchool.tenTruong}
              </h3>
              <p className="text-[14px] text-slate-600 leading-relaxed mb-2">
                Hiện tại {selectedSchool.tenTruong} chưa có tổ hợp môn cố định đại trà trong dữ
                liệu vì nhà trường sắp xếp môn học lựa chọn và chuyên đề học tập linh hoạt theo
                từng <strong>lớp chuyên</strong> (Toán, Vật lí, Hóa học, Sinh học, Tin học, Ngữ
                văn, Lịch sử, Địa lí, Ngoại ngữ...).
              </p>
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                Em hãy dựa vào <strong>04 môn thi tốt nghiệp dự kiến</strong> và{' '}
                <strong>bảng đối chiếu nguyện vọng đại học</strong> bên dưới để đăng ký nhóm môn
                lựa chọn tương ứng với lớp chuyên của mình.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {top3Combos.map((item, idx) => {
              const isGold = idx === 0;
              const isActive = activeScored?.combo.maToHop === item.combo.maToHop;

              return (
                <div
                  key={item.combo.maToHop}
                  className={`flex flex-col justify-between rounded-2xl bg-white p-5 transition-all ${
                    isGold
                      ? 'border-2 border-amber-400 shadow-md ring-2 ring-amber-100'
                      : isActive
                      ? 'border-2 border-[#1D63ED] shadow-md'
                      : 'border border-slate-200 shadow-sm hover:border-blue-300'
                  }`}
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                          {isGold ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                              Đề xuất nổi bật
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold">
                              Phương án {idx + 1}
                            </span>
                          )}
                          <span className="font-mono text-[11.5px] font-semibold px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-700">
                            {item.combo.maToHop}
                          </span>
                        </div>
                        <h3 className="text-[16px] font-extrabold text-slate-900">
                          {rankLabels[idx] || `Top ${idx + 1}`}
                        </h3>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-[10.5px] font-semibold text-slate-400">Độ phù hợp</div>
                        <div
                          className={`text-[18px] font-extrabold tabular-nums leading-tight ${
                            isGold ? 'text-amber-600' : 'text-[#1D63ED]'
                          }`}
                        >
                          {item.totalScore}%
                        </div>
                      </div>
                    </div>

                    {/* 4 Elective Subjects 2x2 Grid */}
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 mb-3.5">
                      <div className="text-[11px] font-bold text-slate-500 tracking-wide mb-2.5">
                        4 MÔN HỌC LỰA CHỌN (10–12)
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {item.combo.monLuaChon.map((mon) => (
                          <div
                            key={`${item.combo.maToHop}-${mon}`}
                            className="flex items-start gap-1.5 text-[12.5px] font-semibold text-slate-800 leading-snug bg-white rounded-lg border border-slate-200/70 px-2.5 py-2"
                          >
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                            <span className="min-w-0">{mon}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Chuyên đề học tập */}
                    <div className="text-[12.5px] text-slate-600 leading-relaxed mb-4">
                      <span className="font-bold text-slate-800">• Chuyên đề học tập:</span>{' '}
                      {item.combo.chuyenDe.length > 0
                        ? item.combo.chuyenDe.join(', ')
                        : 'Theo kế hoạch giáo dục nhà trường'}
                    </div>
                  </div>

                  {/* Bottom Status Button */}
                  <button
                    type="button"
                    onClick={() => setActiveComboCode(item.combo.maToHop)}
                    className={`w-full h-10 rounded-xl text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isActive
                        ? isGold
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'bg-[#1D63ED] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#1D63ED]'
                    }`}
                  >
                    {isActive ? (
                      <>
                        <Award className="w-4 h-4" />
                        <span>Đang xem phân tích tổ hợp này</span>
                      </>
                    ) : (
                      <span>Xem chi tiết với tổ hợp này</span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* SECTION 3: THPT Subject Structure & 04 Graduation Exam Subjects (3 equal columns) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
        <h2 className="text-[18px] font-bold text-slate-900 mb-4">
          Tổng hợp cơ cấu môn học THPT &amp; 04 môn thi tốt nghiệp dự kiến
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Col 1: Mandatory THPT (Strictly 5 subjects) */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                  1
                </span>
                <h3 className="text-[13px] font-bold text-slate-900 tracking-wide">
                  MÔN BẮT BUỘC THPT:
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {MANDATORY_THPT_SUBJECTS.map((mon) => (
                  <span
                    key={mon}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-[13px] font-semibold shadow-2xs"
                  >
                    {mon}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-[12px] text-slate-500 leading-relaxed pt-3 border-t border-slate-200/70">
              Toán &amp; Ngữ văn là 2 môn thi tốt nghiệp bắt buộc. Ngoại ngữ &amp; Lịch sử học đến
              lớp 12 và có thể chọn làm môn thi tự chọn.
            </p>
          </div>

          {/* Col 2: 4 Elective Subjects (Top 1 / Active) */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/30 p-4 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#1D63ED] text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-[13px] font-bold text-slate-900 tracking-wide leading-tight">
                    {activeScored && activeScored.rank > 1
                      ? `4 MÔN LỰA CHỌN (TOP ${activeScored.rank}):`
                      : '4 MÔN LỰA CHỌN (ĐỀ XUẤT TOP 1):'}
                  </h3>
                </div>
                {activeScored && (
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-blue-200 text-[#1D63ED] shrink-0">
                    {activeScored.combo.maToHop}
                  </span>
                )}
              </div>

              {activeScored ? (
                <div className="flex flex-wrap gap-2">
                  {activeScored.combo.monLuaChon.map((mon) => (
                    <span
                      key={mon}
                      className="px-3 py-1.5 rounded-xl bg-white border border-blue-200/90 text-blue-950 text-[13px] font-semibold"
                    >
                      {mon}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[13px] text-slate-600 leading-relaxed">
                  Tùy theo định hướng lớp chuyên tại {selectedSchool.tenTruong}, ưu tiên chọn các
                  môn có trong tổ hợp xét tuyển đại học bên dưới.
                </p>
              )}
            </div>

            <p className="text-[12.5px] text-slate-600 leading-relaxed pt-3 border-t border-blue-200/60">
              <strong className="text-slate-800">Chuyên đề:</strong>{' '}
              {activeScored && activeScored.combo.chuyenDe.length > 0
                ? activeScored.combo.chuyenDe.join(', ')
                : 'Đăng ký theo lớp chuyên / kế hoạch của trường'}
            </p>
          </div>

          {/* Col 3: 04 Graduation Exam Subjects */}
          <div className="rounded-2xl border-2 border-[#1D63ED] bg-blue-50/60 p-4 flex flex-col justify-between gap-3.5">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-7 h-7 rounded-lg bg-[#1D63ED] text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                  3
                </span>
                <h3 className="text-[13px] font-bold text-slate-900 tracking-wide">
                  04 MÔN THI TỐT NGHIỆP DỰ KIẾN:
                </h3>
              </div>

              {/* Top Row: Mandatory 2 */}
              <div className="grid grid-cols-2 gap-2 mb-2.5">
                <div className="px-3 py-2 rounded-xl bg-white border border-blue-200 text-center text-[12.5px] font-bold text-slate-800">
                  Bắt buộc: <span className="text-[#1D63ED]">Toán</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-white border border-blue-200 text-center text-[12.5px] font-bold text-slate-800">
                  Bắt buộc: <span className="text-[#1D63ED]">Ngữ văn</span>
                </div>
              </div>

              {/* Bottom Row: Elective 1 & 2 */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white border border-blue-300 p-3 flex flex-col justify-between shadow-2xs">
                  <div className="text-[10px] font-bold text-[#1D63ED] tracking-wider mb-1">
                    TỰ CHỌN 1
                  </div>
                  <div className="text-[14.5px] font-extrabold text-slate-900 leading-tight mb-1.5">
                    {examPlan.elective1.subject}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 leading-snug">
                    {examPlan.elective1.role}
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-blue-300 p-3 flex flex-col justify-between shadow-2xs">
                  <div className="text-[10px] font-bold text-[#1D63ED] tracking-wider mb-1">
                    TỰ CHỌN 2
                  </div>
                  <div className="text-[14.5px] font-extrabold text-slate-900 leading-tight mb-1.5">
                    {examPlan.elective2.subject}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 leading-snug">
                    {examPlan.elective2.role}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-blue-200/80 text-[12.5px] font-bold text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">
                Đáp ứng yêu cầu môn thi cho {examPlan.satisfiedWishCount}/
                {examPlan.totalWishCount} nguyện vọng
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Admission Combination Comparison Table + Closing Message */}
      <div className="space-y-4">
        <div>
          <h2 className="text-[19px] font-bold text-slate-900">
            Bảng đối chiếu tổ hợp xét tuyển theo từng nguyện vọng đại học
          </h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Đối chiếu các tổ hợp dùng điểm thi tốt nghiệp THPT (đã loại trừ các mã bài thi riêng
            như Q00, Q21, K00) với 4 môn thi dự kiến:{' '}
            <strong className="text-slate-800">{examPlan.allFour.join(', ')}</strong>.
          </p>
        </div>

        <div className="space-y-4">
          {wishEvaluations.map((ev) => {
            const statusClass =
              ev.status === 'met'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : ev.status === 'met_with_condition'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-red-50 text-red-700 border-red-200';

            return (
              <div
                key={ev.wish.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Wish Header */}
                <div className="p-4 sm:px-5 bg-slate-50/70 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="px-2.5 py-1 rounded-lg bg-[#1D63ED] text-white text-[12px] font-bold shrink-0 mt-0.5">
                      NV{ev.wish.order}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-bold text-slate-900 leading-snug">
                        {ev.wish.tenNganh}
                        <span className="ml-2 font-mono text-[11.5px] font-medium text-slate-500">
                          ({ev.wish.maNganh})
                        </span>
                      </h3>
                      <p className="text-[12.5px] text-slate-600 mt-0.5">
                        {ev.wish.tenTruongDH} • {ev.wish.tinhThanh}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[12px] font-bold whitespace-nowrap shrink-0 self-start sm:self-center ${statusClass}`}
                  >
                    {ev.status === 'met' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    {ev.status === 'met_with_condition' && (
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                    )}
                    {ev.status === 'unmet' && <XCircle className="w-4 h-4 shrink-0" />}
                    <span>{ev.statusLabel}</span>
                  </div>
                </div>

                {/* Inside 2 Columns */}
                <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Left: All THPT Exam Combos in DB */}
                  <div>
                    <div className="text-[11px] font-bold text-slate-500 tracking-wider mb-2.5">
                      CÁC TỔ HỢP DÙNG ĐIỂM THI TRONG CSDL ({ev.examCombos.length})
                    </div>
                    {ev.examCombos.length === 0 ? (
                      <p className="text-[13px] text-slate-500 bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                        Ngành này trong cơ sở dữ liệu hiện chỉ ghi nhận phương thức xét tuyển riêng
                        hoặc chưa có tổ hợp điểm thi tốt nghiệp THPT.
                      </p>
                    ) : (
                      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 overflow-hidden">
                        {ev.examCombos.map((c, cIdx) => (
                          <div
                            key={`${ev.wish.id}-all-${c.maToHop}-${cIdx}`}
                            className="flex items-center justify-between gap-3 px-3 py-2.5 bg-white text-[12.5px]"
                          >
                            <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-800 shrink-0 min-w-[54px] text-center">
                              {c.maToHop}
                            </span>
                            <span className="text-slate-700 text-right leading-snug">
                              {c.subjects.join(', ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Matched Combos */}
                  <div>
                    <div className="text-[11px] font-bold text-[#1D63ED] tracking-wider mb-2.5">
                      TỔ HỢP ĐÁP ỨNG YÊU CẦU MÔN THI ({ev.matchedCombos.length})
                    </div>
                    {ev.matchedCombos.length === 0 ? (
                      <div className="rounded-xl bg-red-50/70 border border-red-200/80 p-3.5 text-[13px] text-red-700">
                        Chưa có tổ hợp nào khớp trọn vẹn với 4 môn thi dự kiến. Em có thể xem thêm
                        Top 2 hoặc Top 3 ở phần trên.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {ev.matchedCombos.map((c, cIdx) => (
                          <div
                            key={`${ev.wish.id}-match-${c.maToHop}-${cIdx}`}
                            className="rounded-xl bg-white border border-blue-200 p-3 shadow-2xs"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-mono text-[13px] font-bold text-[#1D63ED]">
                                {c.maToHop}
                              </span>
                            </div>
                            <p className="text-[12.5px] text-slate-700 leading-snug mb-1.5">
                              {c.subjects.join(', ')}
                            </p>
                            <div className="text-[11.5px] font-bold text-emerald-700 flex items-center gap-1">
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                              <span>Đáp ứng đủ môn thi</span>
                            </div>
                            {c.dieukien && (
                              <p className="text-[11px] text-amber-700 mt-1">{c.dieukien}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    {ev.conditionNote && (
                      <p className="text-[12px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-2.5">
                        <strong>Điều kiện bổ sung cần lưu ý:</strong> {ev.conditionNote}.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing EduGuide AI Message */}
        <div className="rounded-2xl bg-teal-50 border border-teal-200 p-5 sm:p-6 flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-[16px] font-bold text-teal-950 flex items-center gap-1.5">
              <span>Lời nhắn từ EduGuide AI</span>
              <Sparkles className="w-4 h-4 text-teal-600" />
            </h3>
            <p className="text-[13.5px] text-teal-900/90 leading-relaxed">
              Chúc mừng <strong>{studentName}</strong> đã hoàn thành bản kế hoạch học tập lớp 10!
              Tổ hợp môn được đề xuất dựa trên sự kết hợp giữa nguyện vọng đại học, thế mạnh học
              tập và sở thích nghề nghiệp Holland của em. Đừng quên trao đổi thêm cùng gia đình,
              thầy cô chủ nhiệm và kiểm tra các điều kiện bổ sung (như chứng chỉ ngoại ngữ hoặc môn
              năng khiếu nếu có) trong đề án tuyển sinh mới nhất của từng trường. Chúc em luôn tự
              tin, giữ vững đam mê và tỏa sáng trong hành trình 3 năm THPT phía trước!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
