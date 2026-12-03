import React, { useMemo, useState } from 'react';
import { CheckCircle2, Search, Star, User } from 'lucide-react';
import { StudentRecord } from '../types';

interface StudentSearchPickerProps {
  records: StudentRecord[];
  selectedStudentId: string;
  onSelectStudent: (record: StudentRecord) => void;
  title?: string;
  subtitle?: string;
}

const CLASS_FILTERS = ['Semua', 'Kelas III A', 'Kelas III B', 'Kelas III C'] as const;

export const StudentSearchPicker: React.FC<StudentSearchPickerProps> = ({
  records,
  selectedStudentId,
  onSelectStudent,
  title = 'Cari Nama Lengkapmu',
  subtitle = 'Ketik namamu atau pilih kelasmu terlebih dahulu sebelum bermain atau mengerjakan kuis.',
}) => {
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState<(typeof CLASS_FILTERS)[number]>('Semua');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records
      .filter((r) => {
        if (classFilter !== 'Semua' && r.className !== classFilter) {
          return false;
        }
        if (!q) return true;
        return (
          r.studentName.toLowerCase().includes(q) ||
          r.className.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.studentName.localeCompare(b.studentName, 'id'));
  }, [records, query, classFilter]);

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EAE2D6] shadow-sm space-y-5">
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-bold text-[#23292E]">
          {title}
        </h2>
        <p className="text-sm font-medium text-slate-600">{subtitle}</p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search
          className="w-5 h-5 text-[#6BAF5D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ketik nama lengkapmu (contoh: Muhammad Alif, Aisyah, Zaki)..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#F9FAFB] border-2 border-[#EAE2D6] focus:border-[#6BAF5D] focus:bg-white focus:outline-none font-semibold text-base text-[#23292E] placeholder:text-slate-400"
        />
      </div>

      {/* Class Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F5E6D3]/60 rounded-full">
          {CLASS_FILTERS.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setClassFilter(cls)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                classFilter === cls
                  ? 'bg-[#6BAF5D] text-white'
                  : 'text-[#23292E] hover:bg-white/80'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        <span className="text-xs font-bold text-[#64748B] tabular-nums">
          Ditemukan {filtered.length} siswa
        </span>
      </div>

      {/* Indexed Student List */}
      <div className="max-h-72 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filtered.length === 0 ? (
          <div className="sm:col-span-2 p-6 rounded-2xl bg-[#F5E6D3]/40 border border-[#EAE2D6] text-center space-y-1">
            <p className="font-display font-bold text-lg text-[#23292E]">
              Nama tidak ditemukan
            </p>
            <p className="text-xs font-medium text-slate-600">
              Periksa ejaan namamu, atau minta Ibu/Bapak Guru menambahkan namamu di Dasbor Guru.
            </p>
          </div>
        ) : (
          filtered.map((student) => {
            const isSelected = selectedStudentId === student.id;
            return (
              <button
                key={student.id}
                type="button"
                onClick={() => onSelectStudent(student)}
                className={`p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all ${
                  isSelected
                    ? 'bg-[#EFFAEA] border-[#6BAF5D] text-[#23292E]'
                    : 'bg-[#F9FAFB] hover:bg-[#F5E6D3]/50 border-[#EAE2D6] text-[#23292E]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#6BAF5D] text-white'
                        : 'bg-white border border-[#EAE2D6] text-[#B57A4E]'
                    }`}
                  >
                    <User className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-[#23292E] truncate">
                      {student.studentName}
                    </p>
                    <p className="text-xs font-semibold text-slate-500">
                      {student.className}
                      {student.starsEarned > 0 && ` · ${student.starsEarned} Bintang`}
                    </p>
                  </div>
                </div>

                {isSelected ? (
                  <CheckCircle2 className="w-5 h-5 text-[#4E8A42] shrink-0" aria-hidden="true" />
                ) : student.starsEarned > 0 ? (
                  <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" aria-hidden="true" />
                ) : null}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
