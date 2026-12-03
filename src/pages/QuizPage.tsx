import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Trophy,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/learningData';
import { LearningProgress, PageId, QuizResult, StudentRecord } from '../types';
import { MascotKata } from '../components/MascotKata';
import { StudentSearchPicker } from '../components/StudentSearchPicker';
import {
  playClickSound,
  playCorrectSound,
  playVictorySound,
  playWrongSound,
} from '../utils/sound';

interface QuizPageProps {
  progress: LearningProgress;
  studentRecords: StudentRecord[];
  soundEnabled: boolean;
  onSelectStudent: (record: StudentRecord) => void;
  onFinishQuiz: (result: QuizResult) => void;
  onNavigate: (page: PageId) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  progress,
  studentRecords,
  soundEnabled,
  onSelectStudent,
  onFinishQuiz,
  onNavigate,
}) => {
  const [started, setStarted] = useState(false);
  const [changingStudent, setChangingStudent] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [sinonimCorrect, setSinonimCorrect] = useState(0);
  const [antonimCorrect, setAntonimCorrect] = useState(0);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect =
    isAnswered && selectedOption === currentQuestion.correctIndex;
  const currentScore = correctCount * 10;
  const progressPercent = Math.round(
    ((currentIndex + (isAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100
  );

  const handleStartQuiz = () => {
    if (!progress.studentName.trim()) return;
    playClickSound(soundEnabled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setSinonimCorrect(0);
    setAntonimCorrect(0);
    setStarted(true);
  };

  const handleSelectAnswer = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      playCorrectSound(soundEnabled);
      setCorrectCount((prev) => prev + 1);
      if (currentQuestion.category === 'sinonim') {
        setSinonimCorrect((prev) => prev + 1);
      } else {
        setAntonimCorrect((prev) => prev + 1);
      }
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleNextQuestion = () => {
    playClickSound(soundEnabled);
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const totalQuestions = QUIZ_QUESTIONS.length;
      const finalScore = correctCount * 10;
      const wrongCount = totalQuestions - correctCount;
      const percentage = Math.round((correctCount / totalQuestions) * 100);
      const stars =
        finalScore >= 90
          ? 5
          : finalScore >= 70
            ? 4
            : finalScore >= 50
              ? 3
              : finalScore >= 30
                ? 2
                : 1;

      playVictorySound(soundEnabled);
      onFinishQuiz({
        completed: true,
        score: finalScore,
        correctCount,
        wrongCount,
        stars,
        percentage,
        sinonimCorrect,
        antonimCorrect,
        completedAt: new Date().toISOString(),
      });
    }
  };

  if (!started) {
    return (
      <div className="px-5 sm:px-10 py-8 space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onNavigate('games');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Permainan</span>
          </button>

          {progress.quiz?.completed && (
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onNavigate('results');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-[#23292E] bg-[#F5E6D3] hover:bg-[#EAD4B9] transition-colors"
            >
              <Trophy className="w-4 h-4 text-[#B57A4E]" aria-hidden="true" />
              <span>Lihat Hasil Terakhir ({progress.quiz.score})</span>
            </button>
          )}
        </div>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE2D6] shadow-sm space-y-5 animate-pop-in">
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#B57A4E]">
              EVALUASI KELAS 3 MI · 5 SOAL SINONIM &amp; 5 SOAL ANTONIM
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23292E]">
              Kuis <span className="text-[#6BAF5D]">Penjelajah Kata</span>
            </h1>
            <p className="text-base font-medium text-slate-600">
              Jawab 10 soal pilihan ganda dengan teliti. Setiap jawaban benar bernilai 10 poin!
            </p>
          </div>

          {progress.studentName && !changingStudent ? (
            <div className="p-5 rounded-2xl bg-[#EFFAEA] border border-[#6BAF5D]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#6BAF5D] text-white flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#3F7A34]">Siswa Terpilih</p>
                  <p className="font-display text-xl font-bold text-[#23292E]">
                    {progress.studentName} · {progress.studentClass}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChangingStudent(true)}
                className="px-4 py-2 rounded-full text-xs font-bold text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] self-start sm:self-center"
              >
                Ganti Nama Siswa
              </button>
            </div>
          ) : (
            <StudentSearchPicker
              records={studentRecords}
              selectedStudentId={progress.studentId}
              title="Cari Nama Lengkapmu Sebelum Mulai Kuis"
              subtitle="Ketik nama lengkapmu atau pilih kelasmu (III A, III B, III C) dari daftar yang terdaftar di Dasbor Guru."
              onSelectStudent={(record) => {
                playClickSound(soundEnabled);
                onSelectStudent(record);
                setChangingStudent(false);
              }}
            />
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              disabled={!progress.studentName.trim()}
              onClick={handleStartQuiz}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-base text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] disabled:opacity-45 disabled:cursor-not-allowed shadow-sm active:translate-y-0.5 transition-all"
            >
              <span>Mulai Kuis Sekarang</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onNavigate('sinonim');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-[#B57A4E]" aria-hidden="true" />
              <span>Baca Materi Lagi</span>
            </button>
          </div>

          <MascotKata
            title="Pesan Semangat dari KATA"
            message="Jangan terburu-buru ya! Bacalah setiap kalimat dengan cermat. Kalau belum tepat, KATA akan langsung membantumu memahami jawabannya."
            mood="happy"
          />
        </section>
      </div>
    );
  }

  return (
    <div className="px-5 sm:px-10 py-8 space-y-6 max-w-4xl mx-auto">
      {/* Quiz Top Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EAE2D6] shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 font-display font-bold text-[#23292E]">
            <span className="tabular-nums text-lg">
              Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span
              className={`text-sm font-bold ${
                currentQuestion.category === 'sinonim'
                  ? 'text-[#4E8A42]'
                  : 'text-[#B57A4E]'
              }`}
            >
              {currentQuestion.category === 'sinonim'
                ? 'Topik: Sinonim'
                : 'Topik: Antonim'}
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">·</span>
            <span className="text-xs font-sans font-bold text-slate-600 hidden sm:inline">
              {progress.studentName}
            </span>
          </div>

          <div className="font-display text-lg font-bold text-[#4E8A42] tabular-nums">
            Skor Sementara: {currentScore}
          </div>
        </div>

        <div
          className="w-full h-3 bg-[#EAE2D6] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres pengerjaan kuis"
        >
          <div
            className="h-full bg-[#6BAF5D] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE2D6] shadow-sm space-y-6 animate-pop-in">
        <div className="p-5 sm:p-6 rounded-2xl bg-[#E8F4FF]/70 border border-[#A7D8FF]">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23292E] leading-snug">
            {currentQuestion.prompt}
          </h2>
        </div>

        {/* 4 Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const chosen = selectedOption === idx;
            const rightOption = idx === currentQuestion.correctIndex;

            let cardStyle =
              'bg-white hover:bg-[#F5E6D3]/50 border-[#EAE2D6] hover:border-[#6BAF5D] text-[#23292E]';
            if (isAnswered) {
              if (rightOption) {
                cardStyle =
                  'bg-[#EFFAEA] border-[#6BAF5D] text-[#23292E] animate-celebrate';
              } else if (chosen && !rightOption) {
                cardStyle =
                  'bg-rose-50 border-rose-400 text-rose-900 animate-gentle-shake';
              } else {
                cardStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectAnswer(idx)}
                className={`p-4 sm:p-5 rounded-2xl border-2 font-display text-lg sm:text-xl font-bold text-left flex items-center justify-between gap-3 transition-all ${cardStyle}`}
              >
                <span className="flex items-center gap-3.5">
                  <span className="w-9 h-9 rounded-xl bg-[#F5E6D3] text-[#23292E] flex items-center justify-center text-base font-bold shrink-0">
                    {letter}
                  </span>
                  <span>{option}</span>
                </span>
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

        {/* Immediate Feedback & Next Button */}
        {isAnswered && (
          <div
            className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in ${
              isCorrect
                ? 'bg-[#EFFAEA] border-[#6BAF5D]/50 text-[#23292E]'
                : 'bg-[#F5E6D3]/80 border-[#B57A4E]/40 text-[#23292E]'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {isCorrect ? (
                <CheckCircle2 className="w-7 h-7 text-[#4E8A42] shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Sparkles className="w-7 h-7 text-[#B57A4E] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="space-y-1">
                <p className="font-display text-lg font-bold">
                  {isCorrect
                    ? 'Benar! +10 Poin untukmu!'
                    : 'Belum tepat, yuk perhatikan penjelasannya:'}
                </p>
                <p className="text-sm sm:text-base font-medium leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm sm:text-base text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all shrink-0"
            >
              <span>
                {currentIndex < QUIZ_QUESTIONS.length - 1
                  ? 'Soal Berikutnya'
                  : 'Lihat Hasil Belajar'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
