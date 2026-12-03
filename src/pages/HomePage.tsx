import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  GraduationCap,
  Play,
  RotateCcw,
  Search,
  Star,
  Trophy,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CARD_MC_ANTONIM,
  CARD_MC_KUIS,
  CARD_MC_PERMAINAN,
  CARD_MC_SINONIM,
  HERO_IMAGE_PATH,
  MINECRAFT_MEADOW_BG,
  MINECRAFT_SKY_VILLAGE_BG,
} from '../data/learningData';
import { LearningProgress, PageId, StudentRecord } from '../types';
import { StudentSearchPicker } from '../components/StudentSearchPicker';
import { calculateEarnedStars, calculateOverallPercent } from '../utils/storage';

interface HomePageProps {
  progress: LearningProgress;
  studentRecords: StudentRecord[];
  onNavigate: (page: PageId) => void;
  onToggleSound: () => void;
  onSelectStudent: (record: StudentRecord) => void;
  onResetProgress: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  progress,
  studentRecords,
  onNavigate,
  onToggleSound,
  onSelectStudent,
  onResetProgress,
}) => {
  const overallPercent = calculateOverallPercent(progress);
  const totalStars = calculateEarnedStars(progress);
  const [pickerExpanded, setPickerExpanded] = useState(false);
  const guideRef = useRef<HTMLElement | null>(null);

  const handleStartAdventure = () => {
    if (!progress.sinonimLearned) {
      onNavigate('sinonim');
    } else if (!progress.antonimLearned) {
      onNavigate('antonim');
    } else if (
      !progress.games.pasangkanDone ||
      !progress.games.lawanKataDone ||
      !progress.games.tebakGambarDone ||
      !progress.games.detektifKalimatDone
    ) {
      onNavigate('games');
    } else {
      onNavigate('quiz');
    }
  };

  const handleScrollToGuide = () => {
    guideRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const featuredCards = [
    {
      id: 'sinonim' as PageId,
      title: 'Materi 1: Sinonim',
      subtitle: 'Kata yang artinya sama',
      done: progress.sinonimLearned && progress.sinonimPracticeDone,
      image: CARD_MC_SINONIM,
      imageAlt: 'Ilustrasi Minecraft anak belajar materi Sinonim di taman bunga',
      accent: '#6BAF5D',
    },
    {
      id: 'antonim' as PageId,
      title: 'Materi 2: Antonim',
      subtitle: 'Kata yang berlawanan',
      done: progress.antonimLearned && progress.antonimPracticeDone,
      image: CARD_MC_ANTONIM,
      imageAlt: 'Ilustrasi Minecraft dunia es dan api untuk materi Antonim',
      accent: '#B57A4E',
    },
    {
      id: 'games' as PageId,
      title: '4 Permainan Kata',
      subtitle: 'Pasangkan, Tebak Foto & Detektif Kalimat',
      done:
        progress.games.pasangkanDone &&
        progress.games.lawanKataDone &&
        progress.games.tebakGambarDone &&
        progress.games.detektifKalimatDone,
      image: CARD_MC_PERMAINAN,
      imageAlt: 'Ilustrasi Minecraft teka-teki balok kata untuk Permainan Kata',
      accent: '#4E8A42',
    },
    {
      id: 'quiz' as PageId,
      title: 'Kuis Kelas 3 MI',
      subtitle: '10 soal berhadiah bintang',
      done: Boolean(progress.quiz?.completed),
      image: CARD_MC_KUIS,
      imageAlt: 'Ilustrasi Minecraft piala emas dan buku untuk Kuis Kelas 3',
      accent: '#B57A4E',
    },
  ];

  return (
    <div className="space-y-0">
      {/* 1. HERO SECTION with Minecraft Voxel Village Backdrop */}
      <section className="relative overflow-hidden px-5 sm:px-10 pt-8 pb-16 sm:pt-12 sm:pb-20">
        <img
          src={MINECRAFT_SKY_VILLAGE_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F9FAFB] via-[#F9FAFB]/94 to-[#E8F4FF]/50"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase text-[#475569]">
              BAHASA INDONESIA · KELAS 3 MI
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#23292E] leading-[1.06] tracking-tight text-balance">
              <span className="block">Halo,</span>
              <span className="block">Penjelajah</span>
              <span className="text-[#6BAF5D]">Kata!</span>
            </h1>

            <p className="text-[#23292E] text-base sm:text-lg leading-relaxed max-w-md font-medium">
              Yuk, belajar menemukan kata yang memiliki arti sama dan kata yang memiliki arti berlawanan dengan cara yang seru!
            </p>

            {/* Primary CTA + Secondary Guide Action */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={handleStartAdventure}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] shadow-sm active:translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              >
                <span>Mulai Petualangan</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleScrollToGuide}
                className="inline-flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#23292E] hover:text-[#4E8A42] transition-colors whitespace-nowrap shrink-0 bg-white/85 px-4 py-2 rounded-full border border-white shadow-xs"
              >
                <span className="w-7 h-7 rounded-full border-2 border-[#23292E] bg-white flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>Petunjuk Belajar</span>
              </button>
            </div>
          </div>

          {/* Right Column: Layered Illustration Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-[#F5E6D3]">
              <img
                src={HERO_IMAGE_PATH}
                alt="Dua siswa kelas 3 belajar membaca bersama"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="bg-[#6BAF5D] h-2.5 w-full" aria-hidden="true" />
              <div className="bg-[#B57A4E] h-2 w-full" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Curved Wavy Horizon Divider */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-10 sm:h-14 text-[#F9FAFB]"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,28 C360,72 1080,-10 1440,36 L1440,70 L0,70 Z"
          />
        </svg>
      </section>

      {/* Utility Strip: Indexed Student Search Trigger, Sound Toggle, and Live Progress */}
      <section className="px-5 sm:px-10 pt-2 pb-4 space-y-4">
        <div className="rounded-2xl bg-[#F5E6D3]/65 border border-[#E6D6C1] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <User className="w-4 h-4 text-[#B57A4E] shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold text-slate-700">
              Siswa:{' '}
              <strong className="text-[#23292E]">
                {progress.studentName
                  ? `${progress.studentName} (${progress.studentClass})`
                  : 'Belum dipilih'}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setPickerExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-colors"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {pickerExpanded
                  ? 'Tutup Pencarian'
                  : progress.studentName
                  ? 'Ganti / Cari Nama'
                  : 'Cari Namamu di Sini'}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" aria-hidden="true" />
              <span>{totalStars} Bintang</span>
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="tabular-nums text-[#4E8A42] font-bold">
              Progres {overallPercent}%
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#23292E] font-bold transition-colors"
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#6BAF5D]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
              )}
              <span>{progress.soundEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
            </button>
            {overallPercent > 0 && (
              <>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Sesi</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Inline Expandable Student Search (No Modal Popup) */}
        {pickerExpanded && (
          <div className="animate-pop-in">
            <StudentSearchPicker
              records={studentRecords}
              selectedStudentId={progress.studentId}
              onSelectStudent={(record) => {
                onSelectStudent(record);
                setPickerExpanded(false);
              }}
            />
          </div>
        )}
      </section>

      {/* 2. FEATURED LEARNING MODULES ROW WITH MINECRAFT-STYLE ARTWORK */}
      <section className="px-5 sm:px-10 py-6 space-y-6">
        <div className="text-center space-y-1.5">
          <h2 className="text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-[#23292E]">
            JELAJAHI MATERI &amp; PERMAINAN
          </h2>
          <p className="text-sm font-medium text-slate-600">
            Pilih materi belajar, mainkan 4 permainan kata, lalu kerjakan kuis berhadiah bintang.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="group text-left rounded-2xl overflow-hidden bg-white border border-[#EAE2D6] shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-200 flex flex-col"
            >
              <div className="relative h-40 w-full overflow-hidden bg-[#F5E6D3]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  className="absolute bottom-0 inset-x-0 h-1.5"
                  style={{ backgroundColor: card.accent }}
                  aria-hidden="true"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#23292E]">
                    {card.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 mt-0.5">
                    {card.subtitle}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-bold">
                  {card.done ? (
                    <span className="inline-flex items-center gap-1 text-[#4E8A42]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Selesai</span>
                    </span>
                  ) : (
                    <span className="text-[#B57A4E]">Buka Sekarang</span>
                  )}
                  <ArrowRight
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#23292E] transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. INLINE LEARNING GUIDE & PROGRESS BAR (Clean, No KATA Sticker Popup) */}
      <section ref={guideRef} className="px-5 sm:px-10 py-6 space-y-5">
        <div className="rounded-3xl bg-white border border-[#EAE2D6] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#4E8A42]">
                PETUNJUK BELAJAR SISWA
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#23292E]">
                3 Langkah Mudah Belajar Sinonim &amp; Antonim
              </h2>
            </div>

            <div className="w-full md:w-64 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                <span>Progres Belajarmu</span>
                <span className="text-[#4E8A42] tabular-nums">{overallPercent}%</span>
              </div>
              <div
                className="w-full h-3 bg-[#EAE2D6] rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={overallPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-[#6BAF5D] rounded-full transition-all duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAE2D6] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#A7D8FF]/50 text-[#1E5B88] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#23292E]">
                  1. Baca Materi Bergambar
                </h3>
                <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                  Pelajari kartu contoh Sinonim dan Antonim lalu kerjakan latihan singkatnya.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAE2D6] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#D7F0D1] text-[#3F7A34] flex items-center justify-center shrink-0">
                <Gamepad2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#23292E]">
                  2. Mainkan 4 Permainan
                </h3>
                <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                  Cari namamu tanpa login, lalu mainkan Pasangkan Kata, Lawan Kata, Tebak Foto &amp; Detektif Kalimat.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAE2D6] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F5E6D3] text-[#8E5D38] flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#23292E]">
                  3. Kerjakan Kuis Akhir
                </h3>
                <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                  Jawab 10 soal kuis untuk mengumpulkan bintang. Guru memantau nilaimu melalui Dasbor Guru.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE2D6]">
            <button
              type="button"
              onClick={() => onNavigate('sinonim')}
              className="inline-flex items-center gap-2 font-bold text-sm text-[#23292E] border-b-2 border-[#23292E] pb-0.5 hover:text-[#4E8A42] hover:border-[#4E8A42] transition-colors"
            >
              <span>Mulai dari Materi Sinonim</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('teacher')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B57A4E] hover:text-[#8E5D38] transition-colors"
            >
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Masuk Portal Guru (Login)</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM SCENIC QUOTE BANNER WITH MINECRAFT MEADOW BACKDROP */}
      <section className="relative overflow-hidden px-5 sm:px-10 py-14 sm:py-16">
        <img
          src={MINECRAFT_MEADOW_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F9FAFB] via-[#F9FAFB]/85 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-xl space-y-2">
          <span
            className="font-display text-4xl font-extrabold text-[#6BAF5D] leading-none block"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote className="font-display text-2xl sm:text-3xl font-extrabold text-[#23292E] leading-snug text-balance">
            Belajar kata demi kata untuk membuka dunia makna yang luas.
          </blockquote>
          <p className="text-sm font-semibold text-[#475569] pt-1">
            Belajar Kata, Temukan Makna, Jadilah Penjelajah Bahasa!
          </p>
        </div>
      </section>
    </div>
  );
};
