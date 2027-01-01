import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Building2,
  Plus,
  Trash2,
} from 'lucide-react';
import type { MajorOption, Province, University, WishSelection } from '../types/edu';
import { normalizeTextKey } from '../utils/matching';

interface PageWishesProps {
  studentName: string;
  provinces: Province[];
  universities: University[];
  majorsByUniversity: Record<string, MajorOption[]>;
  wishes: WishSelection[];
  onUpdateWish: (id: string, patch: Partial<WishSelection>) => void;
  onAddWish: () => void;
  onRemoveWish: (id: string) => void;
  onMoveWish: (index: number, direction: 'up' | 'down') => void;
  onContinue: () => void;
}

export function PageWishes({
  studentName,
  provinces,
  universities,
  majorsByUniversity,
  wishes,
  onUpdateWish,
  onAddWish,
  onRemoveWish,
  onMoveWish,
  onContinue,
}: PageWishesProps) {
  const getUniversitiesByProvince = (tinhThanh: string) => {
    if (!tinhThanh) return [];
    const target = normalizeTextKey(tinhThanh);
    return universities.filter((u) => normalizeTextKey(u.tinhThanh) === target);
  };

  const nv1 = wishes[0];
  const nv1Ready = Boolean(nv1 && nv1.maTruongDH && nv1.majorKey);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-6">
      {/* Blue Gradient Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1D63ED] via-[#2563EB] to-[#1E40AF] text-white p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11.5px] font-bold tracking-wider text-blue-100 mb-1.5">
            ĐỊNH HƯỚNG TUYỂN SINH ĐẠI HỌC
          </div>
          <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight">
            Chọn nguyện vọng đại học cho {studentName}
          </h1>
          <p className="text-[13.5px] text-blue-100 mt-1">
            Chọn tối đa 3 nguyện vọng độc lập (NV1 bắt buộc, NV2–NV3 tùy chọn). Nguyện vọng chiếm
            60% trọng số khi đề xuất tổ hợp THPT.
          </p>
        </div>
        <div className="px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white text-[13.5px] font-semibold whitespace-nowrap shrink-0 tabular-nums self-start sm:self-center">
          Đang có: {wishes.length}/3 nguyện vọng
        </div>
      </div>

      {/* Wishes List */}
      <div className="space-y-4">
        {wishes.map((wish, idx) => {
          const order = idx + 1;
          const isNv1 = order === 1;
          const filteredUnis = getUniversitiesByProvince(wish.tinhThanh);
          const availableMajors = wish.maTruongDH ? majorsByUniversity[wish.maTruongDH] || [] : [];
          const selectedMajor = availableMajors.find((m) => m.key === wish.majorKey) || null;
          const selectedUni = universities.find((u) => u.maTruong === wish.maTruongDH) || null;

          return (
            <div
              key={wish.id}
              className={`bg-white rounded-2xl border shadow-sm p-5 transition-colors ${
                isNv1 ? 'border-blue-200' : 'border-slate-200'
              }`}
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[12px] font-bold ${
                      isNv1
                        ? 'bg-[#1D63ED] text-white'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    NV{order}
                  </span>
                  <h2 className="text-[15.5px] font-bold text-slate-900">
                    Nguyện vọng {order}{' '}
                    <span className="text-[12.5px] font-medium text-slate-500">
                      {isNv1 ? '(Bắt buộc)' : '(Tùy chọn)'}
                    </span>
                  </h2>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onMoveWish(idx, 'up')}
                    className={`h-8 px-2.5 rounded-lg border text-[12px] font-semibold inline-flex items-center gap-1 transition-colors ${
                      idx === 0
                        ? 'border-slate-100 text-slate-300 cursor-not-allowed'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>Lên</span>
                  </button>
                  <button
                    type="button"
                    disabled={idx === wishes.length - 1}
                    onClick={() => onMoveWish(idx, 'down')}
                    className={`h-8 px-2.5 rounded-lg border text-[12px] font-semibold inline-flex items-center gap-1 transition-colors ${
                      idx === wishes.length - 1
                        ? 'border-slate-100 text-slate-300 cursor-not-allowed'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                    <span>Xuống</span>
                  </button>
                  {wishes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveWish(wish.id)}
                      title="Xóa nguyện vọng"
                      className="h-8 px-2.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-[12px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 3 Inline Dropdowns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                    1. Tỉnh / Thành phố
                  </label>
                  <select
                    value={wish.tinhThanh}
                    onChange={(e) =>
                      onUpdateWish(wish.id, {
                        tinhThanh: e.target.value,
                        maTruongDH: '',
                        majorKey: '',
                      })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-slate-300 bg-white text-[13.5px] text-slate-900 focus:border-[#1D63ED] focus:ring-2 focus:ring-blue-100 outline-none"
                  >
                    <option value="">-- Chọn tỉnh / thành phố --</option>
                    {provinces.map((p) => (
                      <option key={p.maTinh} value={p.tenTinh}>
                        {p.tenTinh}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                    2. Trường Đại học
                  </label>
                  <select
                    value={wish.maTruongDH}
                    disabled={!wish.tinhThanh}
                    onChange={(e) =>
                      onUpdateWish(wish.id, {
                        maTruongDH: e.target.value,
                        majorKey: '',
                      })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-slate-300 bg-white text-[13.5px] text-slate-900 disabled:bg-slate-50 disabled:text-slate-400 focus:border-[#1D63ED] focus:ring-2 focus:ring-blue-100 outline-none"
                  >
                    <option value="">
                      {wish.tinhThanh
                        ? `-- Chọn trường (${filteredUnis.length}) --`
                        : '-- Chọn tỉnh / thành trước --'}
                    </option>
                    {filteredUnis.map((u) => (
                      <option key={u.maTruong} value={u.maTruong}>
                        {u.tenTruong} ({u.maTruong})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                    3. Ngành đào tạo
                  </label>
                  <select
                    value={wish.majorKey}
                    disabled={!wish.maTruongDH}
                    onChange={(e) =>
                      onUpdateWish(wish.id, {
                        majorKey: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-slate-300 bg-white text-[13.5px] text-slate-900 disabled:bg-slate-50 disabled:text-slate-400 focus:border-[#1D63ED] focus:ring-2 focus:ring-blue-100 outline-none"
                  >
                    <option value="">
                      {wish.maTruongDH
                        ? `-- Chọn ngành đào tạo (${availableMajors.length}) --`
                        : '-- Chọn trường đại học trước --'}
                    </option>
                    {availableMajors.map((m) => (
                      <option key={m.key} value={m.key}>
                        {m.tenNganh} ({m.maNganh})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Selected Major Summary Box */}
              {selectedMajor && selectedUni && (
                <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <BookOpen className="w-4 h-4 text-[#1D63ED] shrink-0" />
                        <span className="text-[14.5px] font-bold text-slate-900">
                          {selectedMajor.tenNganh}
                        </span>
                        <span className="font-mono text-[11.5px] font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                          Mã ngành: {selectedMajor.maNganh}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[12.5px] text-slate-600 mt-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>
                          {selectedUni.tenTruong} • {selectedUni.tinhThanh}
                        </span>
                      </div>
                    </div>
                    <span className="text-[12px] font-semibold text-slate-500 shrink-0 tabular-nums">
                      {selectedMajor.combos.length} tổ hợp / phương thức
                    </span>
                  </div>

                  {selectedMajor.combos.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedMajor.combos.map((combo, cIdx) => (
                        <div
                          key={`${selectedMajor.key}-${combo.maToHop}-${cIdx}`}
                          className="px-3 py-1.5 rounded-xl bg-blue-50/90 border border-blue-200/80 text-[12px] leading-snug text-blue-950"
                        >
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-mono font-bold text-[#1D63ED]">
                              {combo.maToHop}
                            </span>
                            <span className="text-slate-600">
                              ({combo.subjects.join(', ')})
                            </span>
                          </div>
                          {(combo.phuongThuc || combo.dieukien) && (
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              {[combo.phuongThuc, combo.dieukien].filter(Boolean).join(' • ')}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[12.5px] text-slate-500">
                      Chưa ghi nhận chi tiết tổ hợp xét tuyển cho ngành này trong cơ sở dữ liệu.
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={wishes.length >= 3}
          onClick={onAddWish}
          className={`h-11 px-5 rounded-xl border text-[13.5px] font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors ${
            wishes.length >= 3
              ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'border-blue-200 bg-white text-[#1D63ED] hover:bg-blue-50 shadow-xs cursor-pointer'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Thêm nguyện vọng ({wishes.length}/3)</span>
        </button>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {!nv1Ready && (
            <span className="text-[12.5px] text-amber-700 font-medium">
              Hãy hoàn tất chọn Trường &amp; Ngành cho NV1 để xem kết quả.
            </span>
          )}
          <button
            type="button"
            disabled={!nv1Ready}
            onClick={onContinue}
            className={`w-full sm:w-auto h-11 px-6 rounded-xl font-semibold text-[14px] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors ${
              nv1Ready
                ? 'bg-[#1D63ED] hover:bg-[#1552cc] text-white shadow-sm cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Xem kết quả tư vấn</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
