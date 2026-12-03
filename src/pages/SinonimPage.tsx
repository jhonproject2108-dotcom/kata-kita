import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { SINONIM_EXAMPLES, SINONIM_PRACTICE } from '../data/learningData';
import { LearningProgress, PageId } from '../types';
import { MascotKata } from '../components/MascotKata';
import { SinonimVisual } from '../components/WordIllustration';
import { playClickSound, playCorrectSound, playWrongSound } from '../utils/sound';

interface SinonimPageProps {
  progress: LearningProgress;
  soundEnabled: boolean;
  onNavigate: (page: PageId) => void;
  onMarkLearned: () => void;
  onMarkPracticeDone: () => void;
}

export const SinonimPage: React.FC<SinonimPageProps> = ({
  progress,
  soundEnabled,
  onNavigate,
  onMarkLearned,
  onMarkPracticeDone,
}) => {
  const [showAllExamples, setShowAllExamples] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [practiceFinished, setPracticeFinished] = useState(false);

  const practiceRef = useRef<HTMLDivElement>(null);

  const visibleExamples = showAllExamples
    ? SINONIM_EXAMPLES
    : SINONIM_EXAMPLES.slice(0, 4);

  const currentPractice = SINONIM_PRACTICE[practiceIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect =
    isAnswered && selectedOption === currentPractice.correctIndex;

  const handleToggleExamples = () => {
    playClickSound(soundEnabled);
    setShowAllExamples((prev) => !prev);
  };

  const handleScrollToPractice = () => {
    playClickSound(soundEnabled);
    practiceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNextLesson = () => {
    playClickSound(soundEnabled);
    onMarkLearned();
    onNavigate('antonim');
  };

  const handleChoosePracticeOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    if (idx === currentPractice.correctIndex) {
      playCorrectSound(soundEnabled);
      setCorrectCount((prev) => prev + 1);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleNextPractice = () => {
    playClickSound(soundEnabled);
    if (practiceIndex < SINONIM_PRACTICE.length - 1) {
      setPracticeIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setPracticeFinished(true);
      onMarkLearned();
      onMarkPracticeDone();
    }
  };

  const handleRestartPractice = () => {
    playClickSound(soundEnabled);
    setPracticeIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setPracticeFinished(false);
  };

  return (
    <div className="px-5 sm:px-10 py-8 space-y-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>

        <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64748B]">
          MATERI 1 DARI 2 · MENGENAL SINONIM
        </p>
      </div>

      {/* Header Banner */}
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white via-[#F9FAFB] to-[#A7D8FF]/35 border border-[#EAE2D6] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23292E] text-balance">
              Ayo Mengenal <span className="text-[#6BAF5D]">Sinonim!</span>
            </h1>
            <p className="text-base sm:text-lg font-semibold text-slate-700 leading-relaxed max-w-3xl">
              Sinonim adalah dua kata atau lebih yang memiliki arti sama atau hampir sama.
            </p>
          </div>
          {progress.sinonimLearned && (
            <div className="inline-flex items-center gap-2 text-[#4E8A42] font-semibold text-sm shrink-0">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Sudah Dipelajari</span>
            </div>
          )}
        </div>

        <MascotKata
          title="Tips dari KATA"
          message="Perhatikan gambar dan pasangan kata di bawah ini! Kata yang bersinonim bisa saling menggantikan dalam kalimat karena maknanya sama."
          mood="happy"
        />
      </section>

      {/* Example Cards Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#23292E]">
              Kartu Ilustrasi Contoh Sinonim
            </h2>
            <p className="text-sm font-medium text-slate-600">
              Menampilkan {visibleExamples.length} dari {SINONIM_EXAMPLES.length} pasangan sinonim sehari-hari
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleExamples.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-[#EAE2D6] shadow-sm flex flex-col gap-4 animate-pop-in"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wider uppercase text-[#64748B] tabular-nums">
                  Contoh {idx + 1}
                </span>
                <span className="font-display text-lg sm:text-xl font-bold text-[#23292E]">
                  {item.wordA} <span className="text-[#6BAF5D]">=</span> {item.wordB}
                </span>
              </div>

              <SinonimVisual
                illustrationKey={item.illustrationKey}
                imagePath={item.imagePath}
              />

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-2xl bg-[#E8F4FF]/70 border border-[#A7D8FF]/60">
                  <p className="font-display font-bold text-[#1E5B88] text-base">
                    {item.wordA}
                  </p>
                  <p className="text-slate-700 font-medium mt-0.5 leading-snug">
                    {item.captionA}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-[#EFFAEA] border border-[#6BAF5D]/35">
                  <p className="font-display font-bold text-[#3F7A34] text-base">
                    {item.wordB}
                  </p>
                  <p className="text-slate-700 font-medium mt-0.5 leading-snug">
                    {item.captionB}
                  </p>
                </div>
              </div>

              <p className="text-[#23292E] font-medium text-sm bg-[#F5E6D3]/60 rounded-xl px-4 py-3 border border-[#EAE2D6]">
                Contoh kalimat: &ldquo;{item.sentence}&rdquo;
              </p>

              {item.contextNote && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F5E6D3] border border-[#B57A4E]/40 text-[#5D3A1F] text-sm font-medium">
                  <Info className="w-5 h-5 text-[#B57A4E] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{item.contextNote}</p>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleExamples}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#B57A4E]/40 active:translate-y-0.5 transition-all"
            >
              {showAllExamples ? (
                <>
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  <span>Tampilkan Lebih Ringkas</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat Contoh Lainnya ({SINONIM_EXAMPLES.length - 4} lagi)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleScrollToPractice}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm text-[#23292E] bg-[#F5E6D3] hover:bg-[#EAD4B9] border border-[#B57A4E]/40 active:translate-y-0.5 transition-all"
            >
              <Target className="w-4 h-4 text-[#B57A4E]" aria-hidden="true" />
              <span>Coba Latihan</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleNextLesson}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm sm:text-base text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] shadow-sm active:translate-y-0.5 transition-all"
          >
            <span>Lanjut ke Materi Berikutnya</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Interactive Sinonim Activity */}
      <section
        ref={practiceRef}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE2D6] shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#23292E]">
              Latihan Cepat Sinonim
            </h2>
            <p className="text-sm font-medium text-slate-600">
              Uji pemahamanmu sebelum lanjut ke materi Antonim!
            </p>
          </div>
          {!practiceFinished && (
            <span className="font-display font-bold text-[#4E8A42] tabular-nums">
              Soal {practiceIndex + 1} dari {SINONIM_PRACTICE.length}
            </span>
          )}
        </div>

        {!practiceFinished ? (
          <div className="space-y-5">
            <div className="p-5 rounded-2xl bg-[#E8F4FF]/70 border border-[#A7D8FF]">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#23292E]">
                {currentPractice.question}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentPractice.options.map((opt, idx) => {
                const chosen = selectedOption === idx;
                const rightOption = idx === currentPractice.correctIndex;
                let btnStyle =
                  'bg-white hover:bg-[#F5E6D3]/60 border-[#EAE2D6] hover:border-[#6BAF5D] text-[#23292E]';

                if (isAnswered) {
                  if (rightOption) {
                    btnStyle =
                      'bg-[#EFFAEA] border-[#6BAF5D] text-[#23292E] animate-celebrate';
                  } else if (chosen && !rightOption) {
                    btnStyle =
                      'bg-rose-50 border-rose-400 text-rose-900 animate-gentle-shake';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleChoosePracticeOption(idx)}
                    className={`p-4 sm:p-5 rounded-2xl border-2 font-display text-lg font-bold text-left flex items-center justify-between gap-3 transition-all ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && rightOption && (
                      <CheckCircle2 className="w-6 h-6 text-[#4E8A42] shrink-0" aria-hidden="true" />
                    )}
                    {isAnswered && chosen && !rightOption && (
                      <XCircle className="w-6 h-6 text-rose-600 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div
                className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in ${
                  isCorrect
                    ? 'bg-[#EFFAEA] border-[#6BAF5D]/40 text-[#23292E]'
                    : 'bg-[#F5E6D3]/80 border-[#B57A4E]/40 text-[#23292E]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-[#4E8A42] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-6 h-6 text-[#B57A4E] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-display font-bold text-base">
                      {isCorrect ? 'Benar! Hebat sekali!' : 'Hampir tepat! Yuk ingat lagi:'}
                    </p>
                    <p className="text-sm font-medium mt-0.5">
                      {currentPractice.feedback}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextPractice}
                  className="px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] active:translate-y-0.5 transition-all shrink-0"
                >
                  {practiceIndex < SINONIM_PRACTICE.length - 1
                    ? 'Soal Berikutnya'
                    : 'Selesaikan Latihan'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-[#EFFAEA] border border-[#6BAF5D]/40 text-center space-y-4 animate-pop-in">
            <h3 className="font-display text-2xl font-bold text-[#23292E]">
              Latihan Sinonim Selesai!
            </h3>
            <p className="text-base font-semibold text-slate-700">
              Kamu menjawab benar {correctCount} dari {SINONIM_PRACTICE.length} soal latihan dan memperoleh bintang materi Sinonim!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleRestartPractice}
                className="px-5 py-2.5 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6]"
              >
                Ulangi Latihan
              </button>
              <button
                type="button"
                onClick={handleNextLesson}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all"
              >
                <span>Lanjut ke Materi Antonim</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
