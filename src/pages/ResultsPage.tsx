import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Home,
  Pencil,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { LearningProgress, PageId } from '../types';
import { MascotKata } from '../components/MascotKata';
import { playClickSound } from '../utils/sound';

interface ResultsPageProps {
  progress: LearningProgress;
  soundEnabled: boolean;
  onUpdateStudentName: (name: string) => void;
  onNavigate: (page: PageId) => void;
  onRetryQuiz: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  progress,
  soundEnabled,
  onUpdateStudentName,
  onNavigate,
  onRetryQuiz,
}) => {
  const quiz = progress.quiz;
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.studentName);

  if (!quiz || !quiz.completed) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-10 py-12 text-center space-y-6">
        <div className="bg-white rounded-3xl p-8 border border-[#EAE2D6] shadow-sm space-y-5">
          <h1 className="font-display text-3xl font-bold text-[#23292E]">
            Belum Ada Hasil Kuis
          </h1>
          <p className="text-base font-medium text-slate-600">
            Yuk kerjakan 10 soal Kuis Penjelajah Kata terlebih dahulu untuk melihat nilai akhir dan bintangmu!
          </p>
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onNavigate('quiz');
            }}
            className="px-7 py-3.5 rounded-full font-semibold text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all"
          >
            Mulai Kuis Sekarang
          </button>
        </div>
      </div>
    );
  }

  let motivationMessage = 'Jangan menyerah! Yuk, pelajari kembali materinya!';
  let mood: 'happy' | 'encourage' | 'celebrate' = 'encourage';

  if (quiz.score >= 90) {
    motivationMessage = 'Hebat! Kamu adalah Penjelajah Kata yang luar biasa!';
    mood = 'celebrate';
  } else if (quiz.score >= 70) {
    motivationMessage = 'Bagus! Terus berlatih agar semakin pintar!';
    mood = 'happy';
  }

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound(soundEnabled);
    onUpdateStudentName(nameDraft.trim());
    setEditingName(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 space-y-8 animate-pop-in">
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#EAE2D6] shadow-sm space-y-8 text-center">
        {/* Trophy & Student Name */}
        <div className="space-y-3">
          <div className="w-18 h-18 rounded-2xl bg-[#6BAF5D] text-white flex items-center justify-center mx-auto shadow-sm">
            <Trophy className="w-9 h-9" aria-hidden="true" />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23292E]">
            Hasil Belajar Penjelajah Kata
          </h1>

          {!editingName ? (
            <div className="flex items-center justify-center gap-2 text-base sm:text-lg font-semibold text-[#23292E]">
              <span>
                Nama Siswa:{' '}
                {progress.studentName ? progress.studentName : 'Penjelajah Kata'}
              </span>
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setNameDraft(progress.studentName);
                  setEditingName(true);
                }}
                aria-label="Ubah nama siswa"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#4E8A42] hover:bg-[#F5E6D3] transition-colors"
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSaveName}
              className="flex items-center justify-center gap-2 max-w-sm mx-auto"
            >
              <input
                type="text"
                maxLength={40}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                placeholder="Masukkan namamu..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-[#B57A4E]/50 font-semibold text-[#23292E] focus:outline-none focus:border-[#6BAF5D]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D]"
              >
                Simpan
              </button>
            </form>
          )}
        </div>

        {/* 5-Star Visual Display */}
        <div className="space-y-2">
          <div
            className="flex items-center justify-center gap-2.5"
            aria-label={`Kamu memperoleh ${quiz.stars} dari 5 bintang`}
          >
            {[1, 2, 3, 4, 5].map((starNum) => {
              const earned = starNum <= quiz.stars;
              return (
                <Star
                  key={starNum}
                  className={`w-10 h-10 sm:w-11 sm:h-11 transition-transform ${
                    earned
                      ? 'text-amber-500 fill-amber-400 scale-105'
                      : 'text-slate-200 fill-slate-100'
                  }`}
                  aria-hidden="true"
                />
              );
            })}
          </div>
          <p className="font-display text-lg font-bold text-[#B57A4E] tabular-nums">
            {quiz.stars} dari 5 Bintang Diperoleh
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
          <div className="p-5 rounded-2xl bg-[#E8F4FF]/70 border border-[#A7D8FF]">
            <p className="text-xs font-bold text-[#1E5B88]">Nilai Akhir</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#23292E] mt-1 tabular-nums">
              {quiz.score}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#EFFAEA] border border-[#6BAF5D]/40">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#3F7A34]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Jawaban Benar</span>
            </div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#23292E] mt-1 tabular-nums">
              {quiz.correctCount}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
              <XCircle className="w-4 h-4" aria-hidden="true" />
              <span>Jawaban Salah</span>
            </div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-rose-900 mt-1 tabular-nums">
              {quiz.wrongCount}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#F5E6D3]/70 border border-[#B57A4E]/35">
            <p className="text-xs font-bold text-[#8E5D38]">
              Persentase Pemahaman
            </p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#23292E] mt-1 tabular-nums">
              {quiz.percentage}%
            </p>
          </div>
        </div>

        {/* Mascot Motivational Feedback */}
        <div className="text-left">
          <MascotKata
            title="Pesan dari KATA"
            message={motivationMessage}
            mood={mood}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onRetryQuiz();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Ulangi Kuis</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onNavigate('sinonim');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm text-[#23292E] bg-[#F5E6D3] hover:bg-[#EAD4B9] border border-[#B57A4E]/35 transition-all"
          >
            <BookOpen className="w-4 h-4 text-[#8E5D38]" aria-hidden="true" />
            <span>Pelajari Materi Lagi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onNavigate('home');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-slate-100 border border-[#EAE2D6] transition-all"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onNavigate('teacher');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm text-[#4E8A42] bg-[#EFFAEA] hover:bg-[#DCF4D3] border border-[#6BAF5D]/40 transition-all"
          >
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            <span>Lihat di Dasbor Guru</span>
          </button>
        </div>
      </section>
    </div>
  );
};
