import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Gamepad2,
  LogOut,
  Plus,
  Search,
  Star,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { PageId, StudentRecord } from '../types';
import { playClickSound } from '../utils/sound';

interface TeacherDashboardPageProps {
  records: StudentRecord[];
  teacherEmail: string;
  teacherName: string;
  firebaseSyncStatus: 'synced' | 'local';
  soundEnabled: boolean;
  onNavigate: (page: PageId) => void;
  onSignOut: () => void;
  onAddStudent: (studentName: string, className: string) => void;
  onDeleteRecord: (id: string) => void;
  onSelectStudentForSession: (record: StudentRecord) => void;
}

type FilterMode = 'all' | 'quiz-done' | 'playing' | 'needs-help';
type ClassFilter = 'Semua' | 'Kelas III A' | 'Kelas III B' | 'Kelas III C';

export const TeacherDashboardPage: React.FC<TeacherDashboardPageProps> = ({
  records,
  teacherEmail,
  teacherName,
  firebaseSyncStatus,
  soundEnabled,
  onNavigate,
  onSignOut,
  onAddStudent,
  onDeleteRecord,
  onSelectStudentForSession,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [classFilter, setClassFilter] = useState<ClassFilter>('Semua');
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentClass, setNewStudentClass] = useState<'Kelas III A' | 'Kelas III B' | 'Kelas III C'>('Kelas III A');

  const classFilteredRecords = useMemo(() => {
    if (classFilter === 'Semua') return records;
    return records.filter((r) => r.className === classFilter);
  }, [records, classFilter]);

  const summary = useMemo(() => {
    const totalStudents = classFilteredRecords.length;
    const quizCompletedList = classFilteredRecords.filter((r) => r.quiz?.completed);
    const avgQuizScore =
      quizCompletedList.length > 0
        ? Math.round(
            quizCompletedList.reduce((acc, r) => acc + (r.quiz?.score || 0), 0) /
              quizCompletedList.length
          )
        : 0;

    const activePlayersCount = classFilteredRecords.filter(
      (r) =>
        r.games.pasangkanDone ||
        r.games.lawanKataDone ||
        r.games.tebakGambarDone ||
        r.games.detektifKalimatDone ||
        r.sinonimLearned ||
        r.antonimLearned
    ).length;

    const needsGuidanceCount = classFilteredRecords.filter(
      (r) => r.quiz?.completed && r.quiz.score < 70
    ).length;

    return {
      totalStudents,
      quizCompletedCount: quizCompletedList.length,
      avgQuizScore,
      activePlayersCount,
      needsGuidanceCount,
    };
  }, [classFilteredRecords]);

  const filteredRecords = useMemo(() => {
    return classFilteredRecords
      .filter((record) => {
        const matchesSearch =
          record.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          record.className.toLowerCase().includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;

        if (filterMode === 'quiz-done') {
          return Boolean(record.quiz?.completed);
        }
        if (filterMode === 'playing') {
          return (
            !record.quiz?.completed &&
            (record.overallPercent > 0 ||
              record.games.pasangkanDone ||
              record.games.lawanKataDone ||
              record.games.tebakGambarDone ||
              record.games.detektifKalimatDone)
          );
        }
        if (filterMode === 'needs-help') {
          return Boolean(record.quiz?.completed && record.quiz.score < 70);
        }
        return true;
      })
      .sort((a, b) => {
        // Put students with recent activity / scores near the top, then alphabetical
        const aScore = a.overallPercent + (a.quiz?.completed ? 100 : 0);
        const bScore = b.overallPercent + (b.quiz?.completed ? 100 : 0);
        if (bScore !== aScore) return bScore - aScore;
        return a.studentName.localeCompare(b.studentName, 'id');
      });
  }, [classFilteredRecords, searchQuery, filterMode]);

  const handleExportCsv = () => {
    playClickSound(soundEnabled);
    if (filteredRecords.length === 0) return;

    const headers = [
      'Nama Siswa',
      'Kelas',
      'Sinonim Dipelajari',
      'Antonim Dipelajari',
      'Skor Game 1 (Pasangkan)',
      'Skor Game 2 (Lawan Kata)',
      'Skor Game 3 (Tebak Foto)',
      'Skor Game 4 (Detektif Kalimat)',
      'Nilai Kuis',
      'Benar',
      'Salah',
      'Bintang',
      'Progres (%)',
    ];

    const rows = filteredRecords.map((r) => [
      `"${r.studentName.replace(/"/g, '""')}"`,
      `"${r.className}"`,
      r.sinonimLearned ? 'Sudah' : 'Belum',
      r.antonimLearned ? 'Sudah' : 'Belum',
      r.games.pasangkanDone ? r.games.pasangkanScore : 'Belum',
      r.games.lawanKataDone ? r.games.lawanKataScore : 'Belum',
      r.games.tebakGambarDone ? r.games.tebakGambarScore : 'Belum',
      r.games.detektifKalimatDone ? r.games.detektifKalimatScore : 'Belum',
      r.quiz?.completed ? r.quiz.score : 'Belum',
      r.quiz?.completed ? r.quiz.correctCount : '-',
      r.quiz?.completed ? r.quiz.wrongCount : '-',
      r.starsEarned,
      r.overallPercent,
    ]);

    const csvContent =
      [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'laporan-kelas-3-bantuan-kata.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newStudentName.trim();
    if (!trimmed) return;
    playClickSound(soundEnabled);
    onAddStudent(trimmed, newStudentClass);
    setNewStudentName('');
    setShowAddModal(false);
  };

  const getMasteryLabel = (record: StudentRecord) => {
    if (record.quiz?.completed) {
      if (record.quiz.score >= 90) {
        return { label: 'Sangat Baik', tone: 'text-[#3F7A34]', icon: CheckCircle2 };
      }
      if (record.quiz.score >= 70) {
        return { label: 'Tuntas', tone: 'text-[#1E5B88]', icon: CheckCircle2 };
      }
      return { label: 'Perlu Bimbingan', tone: 'text-rose-700', icon: AlertCircle };
    }
    if (
      record.overallPercent > 0 ||
      record.games.pasangkanDone ||
      record.games.lawanKataDone ||
      record.games.tebakGambarDone ||
      record.games.detektifKalimatDone
    ) {
      return { label: 'Sedang Bermain', tone: 'text-[#8E5D38]', icon: Gamepad2 };
    }
    return { label: 'Terdaftar', tone: 'text-slate-500', icon: Clock };
  };

  const getTeacherRecommendation = (record: StudentRecord) => {
    if (!record.quiz?.completed) {
      return 'Siswa belum menyelesaikan kuis akhir. Arahkan siswa untuk mencoba permainan dan mengerjakan Kuis 10 Soal.';
    }
    if (record.quiz.score >= 90) {
      return 'Siswa sudah sangat menguasai konsep Sinonim dan Antonim kelas 3. Dapat diberikan pengayaan membuat kalimat sendiri.';
    }
    if (record.quiz.score >= 70) {
      return 'Pemahaman sudah baik dan mencapai ketuntasan. Ajak siswa mengulang Game Tebak Gambar untuk memperkaya kosakata.';
    }
    return 'Disarankan mendampingi siswa membaca kembali kartu ilustrasi pada Materi Sinonim dan Antonim sebelum mengulang kuis.';
  };

  return (
    <div className="px-5 sm:px-10 py-8 space-y-7">
      {/* Top Bar Breadcrumb & Teacher Info */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onNavigate('home');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#23292E] transition-colors mb-1"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda Siswa</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23292E]">
            Dasbor Guru <span className="text-[#6BAF5D]">Kelas 3 MI</span>
          </h1>
          <p className="text-sm font-medium text-slate-600">
            Guru: <strong className="text-[#23292E]">{teacherName || teacherEmail}</strong>
            <span className="text-slate-300 mx-2" aria-hidden="true">·</span>
            <span>
              {firebaseSyncStatus === 'synced'
                ? 'Tersinkron ke Firebase (jelajah-kata-9c8f2)'
                : 'Mode Lokal + Siap Sinkronisasi'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              setShowAddModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Tambah Siswa</span>
          </button>

          <button
            type="button"
            disabled={filteredRecords.length === 0}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Unduh CSV</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onSignOut();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </div>

      {/* 4-Column Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#EAE2D6]">
          <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Siswa Terindeks
          </p>
          <p className="font-display text-3xl font-bold text-[#23292E] mt-1 tabular-nums">
            {summary.totalStudents}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1 tabular-nums">
            {summary.quizCompletedCount} sudah menyelesaikan kuis
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#EAE2D6]">
          <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Rata-rata Nilai Kuis
          </p>
          <p className="font-display text-3xl font-bold text-[#4E8A42] mt-1 tabular-nums">
            {summary.avgQuizScore}
            <span className="text-base font-sans text-slate-400 font-semibold"> / 100</span>
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">
            Dari siswa yang sudah kuis
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#EAE2D6]">
          <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Aktif Bermain &amp; Belajar
          </p>
          <p className="font-display text-3xl font-bold text-[#1E5B88] mt-1 tabular-nums">
            {summary.activePlayersCount}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">
            Siswa sudah mulai materi/game
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#EAE2D6]">
          <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Perlu Pendampingan
          </p>
          <p className="font-display text-3xl font-bold text-[#B57A4E] mt-1 tabular-nums">
            {summary.needsGuidanceCount}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">
            Nilai kuis di bawah 70
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-white rounded-3xl border border-[#EAE2D6] overflow-hidden shadow-sm">
        <div className="p-4 sm:p-5 border-b border-[#EAE2D6] space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Class Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E8F4FF]/80 rounded-full">
              {(['Semua', 'Kelas III A', 'Kelas III B', 'Kelas III C'] as ClassFilter[]).map(
                (cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setClassFilter(cls);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      classFilter === cls
                        ? 'bg-[#23292E] text-white'
                        : 'text-[#23292E] hover:bg-white/80'
                    }`}
                  >
                    {cls === 'Semua' ? 'Semua Kelas (III A–C)' : cls}
                  </button>
                )
              )}
            </div>

            {/* Live Search */}
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama siswa kelas 3..."
                className="w-full pl-9 pr-3 py-2 rounded-full border border-[#EAE2D6] text-sm font-medium text-[#23292E] focus:outline-none focus:border-[#6BAF5D]"
              />
            </div>
          </div>

          {/* Activity Status Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F5E6D3]/50 rounded-full">
              {(
                [
                  { id: 'all', label: 'Semua Siswa' },
                  { id: 'quiz-done', label: 'Sudah Kuis' },
                  { id: 'playing', label: 'Sedang Bermain' },
                  { id: 'needs-help', label: 'Perlu Bimbingan' },
                ] as { id: FilterMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setFilterMode(tab.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    filterMode === tab.id
                      ? 'bg-white text-[#23292E] shadow-xs'
                      : 'text-slate-600 hover:text-[#23292E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-xs font-bold text-[#64748B] tabular-nums">
              Menampilkan {filteredRecords.length} dari {classFilteredRecords.length} siswa
            </span>
          </div>
        </div>

        {/* Table */}
        {filteredRecords.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="font-display text-xl font-bold text-[#23292E]">
              Tidak ada siswa yang cocok dengan filter ini
            </p>
            <p className="text-sm text-slate-600">
              Coba ubah kata kunci pencarian atau pilih filter &ldquo;Semua Siswa&rdquo;.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-[#F9FAFB]">
                <tr className="border-b border-[#EAE2D6] text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <th className="py-3.5 px-5">Nama Siswa</th>
                  <th className="py-3.5 px-4">Materi</th>
                  <th className="py-3.5 px-4 text-right">Game 1</th>
                  <th className="py-3.5 px-4 text-right">Game 2</th>
                  <th className="py-3.5 px-4 text-right">Game 3</th>
                  <th className="py-3.5 px-4 text-right">Game 4</th>
                  <th className="py-3.5 px-4 text-right">Nilai Kuis</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE2D6]/70 text-sm">
                {filteredRecords.map((record) => {
                  const mastery = getMasteryLabel(record);
                  const MasteryIcon = mastery.icon;

                  return (
                    <tr
                      key={record.id}
                      className="hover:bg-[#F5E6D3]/25 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <p className="font-bold text-[#23292E]">{record.studentName}</p>
                        <p className="text-xs text-slate-500 font-medium">
                          {record.className} · Progres {record.overallPercent}%
                        </p>
                      </td>

                      <td className="py-3.5 px-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                        <div>
                          Sinonim: {record.sinonimLearned ? 'Selesai' : 'Belum'}
                        </div>
                        <div>
                          Antonim: {record.antonimLearned ? 'Selesai' : 'Belum'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right font-semibold tabular-nums">
                        {record.games.pasangkanDone ? (
                          <span className="text-[#3F7A34]">{record.games.pasangkanScore} pts</span>
                        ) : (
                          <span className="text-slate-400">Belum</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right font-semibold tabular-nums">
                        {record.games.lawanKataDone ? (
                          <span className="text-[#3F7A34]">{record.games.lawanKataScore} pts</span>
                        ) : (
                          <span className="text-slate-400">Belum</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right font-semibold tabular-nums">
                        {record.games.tebakGambarDone ? (
                          <span className="text-[#3F7A34]">{record.games.tebakGambarScore} pts</span>
                        ) : (
                          <span className="text-slate-400">Belum</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right font-semibold tabular-nums">
                        {record.games.detektifKalimatDone ? (
                          <span className="text-[#3F7A34]">{record.games.detektifKalimatScore} pts</span>
                        ) : (
                          <span className="text-slate-400">Belum</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right tabular-nums">
                        {record.quiz?.completed ? (
                          <div>
                            <span className="font-display text-lg font-bold text-[#23292E]">
                              {record.quiz.score}
                            </span>
                            <p className="text-xs text-slate-500 font-medium">
                              {record.quiz.correctCount}B / {record.quiz.wrongCount}S
                            </p>
                          </div>
                        ) : (
                          <span className="text-slate-400 font-medium">Belum Kuis</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-bold text-xs ${mastery.tone}`}
                        >
                          <MasteryIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{mastery.label}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              playClickSound(soundEnabled);
                              setSelectedStudent(record);
                            }}
                            aria-label={`Lihat detail ${record.studentName}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-[#1E5B88] bg-[#E8F4FF] hover:bg-[#D2E9FF] transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Detail</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              playClickSound(soundEnabled);
                              onDeleteRecord(record.id);
                            }}
                            aria-label={`Hapus ${record.studentName}`}
                            className="p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add Student Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23292E]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-student-modal-title"
        >
          <div className="bg-[#F9FAFB] rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl border border-white animate-pop-in space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="add-student-modal-title"
                  className="font-display text-2xl font-bold text-[#23292E]"
                >
                  Tambah Siswa Baru
                </h2>
                <p className="text-xs font-medium text-slate-600 mt-1">
                  Siswa yang ditambahkan akan langsung terindeks di kolom pencarian sebelum bermain.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-full bg-white border border-[#EAE2D6] text-slate-600 hover:text-[#23292E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateStudent} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="teacher-add-student-name"
                  className="text-sm font-bold text-[#23292E] block"
                >
                  Nama Lengkap Siswa
                </label>
                <input
                  id="teacher-add-student-name"
                  type="text"
                  required
                  maxLength={50}
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="Contoh: Muhammad Hasan Al-Banna"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#EAE2D6] focus:border-[#6BAF5D] focus:outline-none font-semibold text-[#23292E]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="teacher-add-student-class"
                  className="text-sm font-bold text-[#23292E] block"
                >
                  Pilih Kelas
                </label>
                <select
                  id="teacher-add-student-class"
                  value={newStudentClass}
                  onChange={(e) =>
                    setNewStudentClass(
                      e.target.value as 'Kelas III A' | 'Kelas III B' | 'Kelas III C'
                    )
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#EAE2D6] focus:border-[#6BAF5D] focus:outline-none font-semibold text-[#23292E]"
                >
                  <option value="Kelas III A">Kelas III A</option>
                  <option value="Kelas III B">Kelas III B</option>
                  <option value="Kelas III C">Kelas III C</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-full text-sm font-semibold text-[#23292E] bg-white border border-[#EAE2D6]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#6BAF5D] hover:bg-[#5A9E4D]"
                >
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>Tambahkan ke Daftar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23292E]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-detail-title"
        >
          <div className="bg-[#F9FAFB] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-xl border border-white animate-pop-in space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-[#64748B]">
                  LAPORAN DETAIL SISWA · {selectedStudent.className}
                </p>
                <h2
                  id="student-detail-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#23292E] mt-1"
                >
                  {selectedStudent.studentName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label="Tutup detail siswa"
                className="p-2 rounded-full bg-white border border-[#EAE2D6] text-slate-600 hover:text-[#23292E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-[#EAE2D6]">
                <p className="text-xs font-bold text-slate-500">Nilai Kuis</p>
                <p className="font-display text-2xl font-bold text-[#4E8A42] mt-1 tabular-nums">
                  {selectedStudent.quiz?.completed ? selectedStudent.quiz.score : '-'}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#EAE2D6]">
                <p className="text-xs font-bold text-slate-500">Progres</p>
                <p className="font-display text-2xl font-bold text-[#1E5B88] mt-1 tabular-nums">
                  {selectedStudent.overallPercent}%
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#EAE2D6]">
                <p className="text-xs font-bold text-slate-500">Bintang</p>
                <p className="font-display text-2xl font-bold text-[#B57A4E] mt-1 tabular-nums inline-flex items-center gap-1">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-400" aria-hidden="true" />
                  <span>{selectedStudent.starsEarned}</span>
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#EAE2D6] space-y-3 text-sm">
              <h3 className="font-display text-lg font-bold text-[#23292E]">
                Rincian Materi &amp; Permainan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB]">
                  <span className="font-semibold text-slate-700">Materi Sinonim</span>
                  <span className="font-bold text-[#3F7A34]">
                    {selectedStudent.sinonimLearned ? 'Selesai' : 'Belum'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB]">
                  <span className="font-semibold text-slate-700">Materi Antonim</span>
                  <span className="font-bold text-[#3F7A34]">
                    {selectedStudent.antonimLearned ? 'Selesai' : 'Belum'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB]">
                  <span className="font-semibold text-slate-700">Game 1: Pasangkan</span>
                  <span className="font-bold tabular-nums text-[#23292E]">
                    {selectedStudent.games.pasangkanDone
                      ? `${selectedStudent.games.pasangkanScore} pts`
                      : 'Belum dimainkan'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB]">
                  <span className="font-semibold text-slate-700">Game 2: Lawan Kata</span>
                  <span className="font-bold tabular-nums text-[#23292E]">
                    {selectedStudent.games.lawanKataDone
                      ? `${selectedStudent.games.lawanKataScore} pts`
                      : 'Belum dimainkan'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB]">
                  <span className="font-semibold text-slate-700">Game 3: Tebak Foto</span>
                  <span className="font-bold tabular-nums text-[#23292E]">
                    {selectedStudent.games.tebakGambarDone
                      ? `${selectedStudent.games.tebakGambarScore} pts`
                      : 'Belum dimainkan'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB]">
                  <span className="font-semibold text-slate-700">Game 4: Detektif Kalimat</span>
                  <span className="font-bold tabular-nums text-[#23292E]">
                    {selectedStudent.games.detektifKalimatDone
                      ? `${selectedStudent.games.detektifKalimatScore} pts`
                      : 'Belum dimainkan'}
                  </span>
                </div>
              </div>

              {selectedStudent.quiz?.completed &&
                selectedStudent.quiz.sinonimCorrect !== undefined && (
                  <div className="pt-2 border-t border-[#EAE2D6] flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
                    <span>
                      Kuis Sinonim: {selectedStudent.quiz.sinonimCorrect} / 5 Benar
                    </span>
                    <span>
                      Kuis Antonim: {selectedStudent.quiz.antonimCorrect} / 5 Benar
                    </span>
                  </div>
                )}
            </div>

            <div className="p-4 rounded-2xl bg-[#F5E6D3]/70 border border-[#B57A4E]/35 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8E5D38]">
                Catatan Pendampingan Guru
              </p>
              <p className="text-sm font-medium text-[#23292E]">
                {getTeacherRecommendation(selectedStudent)}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectStudentForSession(selectedStudent);
                  setSelectedStudent(null);
                  onNavigate('home');
                }}
                className="px-5 py-2.5 rounded-full font-semibold text-sm text-[#23292E] bg-[#F5E6D3] hover:bg-[#EAD4B9] border border-[#B57A4E]/35"
              >
                Aktifkan Sesi Siswa Ini
              </button>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D]"
              >
                Tutup Laporan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
