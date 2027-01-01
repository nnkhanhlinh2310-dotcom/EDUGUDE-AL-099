import { useMemo, useState } from 'react';
import { ArrowRight, Check, MapPin, Search, GraduationCap } from 'lucide-react';
import type { HighSchool } from '../types/edu';
import { normalizeTextKey } from '../utils/matching';
import { DriveImage } from './DriveImage';

interface PageSchoolsProps {
  studentName: string;
  schools: HighSchool[];
  selectedSchool: HighSchool | null;
  onSelectSchool: (school: HighSchool) => void;
  onContinue: () => void;
}

export function PageSchools({
  studentName,
  schools,
  selectedSchool,
  onSelectSchool,
  onContinue,
}: PageSchoolsProps) {
  const [query, setQuery] = useState('');

  const filteredSchools = useMemo(() => {
    const q = normalizeTextKey(query);
    if (!q) return schools;
    return schools.filter(
      (s) =>
        normalizeTextKey(s.tenTruong).includes(q) ||
        normalizeTextKey(s.diaChi).includes(q) ||
        normalizeTextKey(s.maTruong).includes(q)
    );
  }, [schools, query]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-[12px] font-semibold text-[#1D63ED] mb-1">
            Bước 2 / 5 • Chọn trường THPT
          </p>
          <h1 className="text-2xl sm:text-[28px] font-extrabold text-slate-900 tracking-tight leading-tight">
            Chào {studentName}! Chọn trường THPT mà bạn trúng tuyển
          </h1>
        </div>
        {selectedSchool && (
          <button
            type="button"
            onClick={onContinue}
            className="h-11 px-5 rounded-xl bg-[#1D63ED] hover:bg-[#1552cc] text-white font-semibold text-[13.5px] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors cursor-pointer"
          >
            <span>Tiếp tục: Khám phá Holland</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Large Search Bar */}
      <div className="relative mb-6">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập tên trường THPT của bạn..."
          aria-label="Tìm kiếm trường THPT"
          className="w-full h-12 pl-12 pr-4 rounded-2xl bg-white border border-slate-200 shadow-sm text-[14.5px] text-slate-900 placeholder:text-slate-400 focus:border-[#1D63ED] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Xóa lọc
          </button>
        )}
      </div>

      <div className="text-[12.5px] text-slate-500 mb-4 flex items-center justify-between gap-2">
        <span className="tabular-nums">
          Hiển thị <strong className="text-slate-800">{filteredSchools.length}</strong> /{' '}
          {schools.length} trường THPT tại Đà Nẵng
        </span>
        {selectedSchool && (
          <span className="text-[#1D63ED] font-semibold truncate">
            Đã chọn: {selectedSchool.tenTruong}
          </span>
        )}
      </div>

      {/* 3-Column Equal School Grid */}
      {filteredSchools.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <GraduationCap className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-[15px] font-semibold text-slate-800 mb-1">
            Không tìm thấy trường phù hợp
          </p>
          <p className="text-[13px] text-slate-500">
            Hãy thử nhập tên ngắn gọn hơn (ví dụ: Phan Châu Trinh, Trần Phú, Lê Quý Đôn...).
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSchools.map((school) => {
            const isSelected = selectedSchool?.maTruong === school.maTruong;
            const hasLogo = school.logoTruongUrls.length > 0 && school.maTruong !== 'THPT011';

            return (
              <button
                key={school.maTruong}
                type="button"
                onClick={() => onSelectSchool(school)}
                className={`group flex flex-col text-left rounded-2xl overflow-hidden bg-white transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#1D63ED] ring-4 ring-blue-100/70 shadow-md'
                    : 'border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md'
                }`}
              >
                {/* Top Half: School Gate Image */}
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden shrink-0">
                  <DriveImage
                    urls={school.anhTruongUrls}
                    alt={school.tenTruong}
                    variant="cover"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                  />

                  {/* Top-left Round White Logo Badge */}
                  <div className="absolute top-3 left-3 w-11 h-11 rounded-full bg-white shadow-md border border-slate-200/80 overflow-hidden flex items-center justify-center p-1">
                    {hasLogo ? (
                      <DriveImage
                        urls={school.logoTruongUrls}
                        alt={`Logo ${school.tenTruong}`}
                        variant="logo"
                        className="w-full h-full object-contain rounded-full"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-blue-50 text-[#1D63ED] flex items-center justify-center">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                    )}
                  </div>

                  {/* Top-right Selected Checkmark */}
                  {isSelected && (
                    <div
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#1D63ED] text-white flex items-center justify-center shadow-md border-2 border-white"
                      aria-label="Đã chọn"
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  )}
                </div>

                {/* Bottom Half: School Details */}
                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <h2 className="text-[15px] font-bold text-slate-900 leading-snug mb-1.5 group-hover:text-[#1D63ED] transition-colors">
                      {school.tenTruong}
                    </h2>
                    <div className="flex items-start gap-1.5 text-[12.5px] text-slate-500 leading-snug">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{school.diaChi || school.tinhThanh}</span>
                    </div>
                  </div>

                  <div
                    className={`pt-2.5 border-t border-slate-100 text-[12.5px] font-semibold flex items-center justify-between ${
                      isSelected ? 'text-[#1D63ED]' : 'text-slate-500 group-hover:text-[#1D63ED]'
                    }`}
                  >
                    <span>{isSelected ? '✓ Đã chọn trường này' : 'Nhấn để chọn'}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Sticky Action when a school is chosen */}
      {selectedSchool && (
        <div className="mt-7 bg-white rounded-2xl border border-blue-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[13.5px] text-slate-700 text-center sm:text-left">
            Trường đã chọn:{' '}
            <strong className="text-slate-900">{selectedSchool.tenTruong}</strong>
            <span className="text-slate-400 mx-2">•</span>
            <span className="text-slate-500 font-mono text-[12px]">{selectedSchool.maTruong}</span>
          </div>
          <button
            type="button"
            onClick={onContinue}
            className="h-11 px-6 rounded-xl bg-[#1D63ED] hover:bg-[#1552cc] text-white font-semibold text-[14px] inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors cursor-pointer"
          >
            <span>Khám phá Holland</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
