import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Gamepad2,
  Layers,
  RotateCcw,
  SearchCheck,
  Sparkles,
  Trophy,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  DETEKTIF_KALIMAT_ITEMS,
  GAME_ANTONIM_ROUNDS,
  GAME_REAL_ELEPHANT,
  GAME_REAL_ICE,
  GAME_SINONIM_ROUNDS,
  TEBAK_GAMBAR_ITEMS,
} from '../data/learningData';
import { GameTabId, LearningProgress, PageId, StudentRecord } from '../types';
import { PictureGuessVisual } from '../components/PictureGuessVisual';
import { StudentSearchPicker } from '../components/StudentSearchPicker';
import { WordMatchBoard } from '../components/WordMatchBoard';
import {
  playClickSound,
  playCorrectSound,
  playVictorySound,
  playWrongSound,
} from '../utils/sound';

interface GamesPageProps {
  progress: LearningProgress;
  studentRecords: StudentRecord[];
  soundEnabled: boolean;
  onNavigate: (page: PageId) => void;
  onSelectStudent: (record: StudentRecord) => void;
  onCompleteGame: (
    game: 'pasangkan' | 'lawanKata' | 'tebakGambar' | 'detektifKalimat',
    score: number
  ) => void;
}

export const GamesPage: React.FC<GamesPageProps> = ({
  progress,
  studentRecords,
  soundEnabled,
  onNavigate,
  onSelectStudent,
  onCompleteGame,
}) => {
  const [activeTab, setActiveTab] = useState<GameTabId>('pasangkan');
  const [changingStudent, setChangingStudent] = useState(false);

  // Game 3: Tebak Gambar (Realistic Photos) state
  const [tgIndex, setTgIndex] = useState(0);
  const [tgSelected, setTgSelected] = useState<number | null>(null);
  const [tgScore, setTgScore] = useState(0);
  const [tgFinished, setTgFinished] = useState(false);

  // Game 4: Detektif Kalimat state
  const [dkIndex, setDkIndex] = useState(0);
  const [dkSelected, setDkSelected] = useState<number | null>(null);
  const [dkScore, setDkScore] = useState(0);
  const [dkFinished, setDkFinished] = useState(false);

  const needsStudentSelection = !progress.studentName.trim() || changingStudent;

  const currentTg = TEBAK_GAMBAR_ITEMS[tgIndex];
  const tgAnswered = tgSelected !== null;
  const tgCorrect = tgAnswered && tgSelected === currentTg.correctIndex;

  const currentDk = DETEKTIF_KALIMAT_ITEMS[dkIndex];
  const dkAnswered = dkSelected !== null;
  const dkCorrect = dkAnswered && dkSelected === currentDk.correctIndex;

  const handleTgSelect = (idx: number) => {
    if (tgAnswered) return;
    setTgSelected(idx);
    if (idx === currentTg.correctIndex) {
      playCorrectSound(soundEnabled);
      setTgScore((prev) => prev + 20);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleTgNext = () => {
    playClickSound(soundEnabled);
    if (tgIndex < TEBAK_GAMBAR_ITEMS.length - 1) {
      setTgIndex((prev) => prev + 1);
      setTgSelected(null);
    } else {
      setTgFinished(true);
      playVictorySound(soundEnabled);
      onCompleteGame('tebakGambar', tgScore);
    }
  };

  const handleTgRestart = () => {
    playClickSound(soundEnabled);
    setTgIndex(0);
    setTgSelected(null);
    setTgScore(0);
    setTgFinished(false);
  };

  const handleDkSelect = (idx: number) => {
    if (dkAnswered) return;
    setDkSelected(idx);
    if (idx === currentDk.correctIndex) {
      playCorrectSound(soundEnabled);
      setDkScore((prev) => prev + 20);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleDkNext = () => {
    playClickSound(soundEnabled);
    if (dkIndex < DETEKTIF_KALIMAT_ITEMS.length - 1) {
      setDkIndex((prev) => prev + 1);
      setDkSelected(null);
    } else {
      setDkFinished(true);
      playVictorySound(soundEnabled);
      onCompleteGame('detektifKalimat', dkScore);
    }
  };

  const handleDkRestart = () => {
    playClickSound(soundEnabled);
    setDkIndex(0);
    setDkSelected(null);
    setDkScore(0);
    setDkFinished(false);
  };

  const gameTabs: {
    id: GameTabId;
    title: string;
    subtitle: string;
    done: boolean;
    icon: typeof Layers;
  }[] = [
    {
      id: 'pasangkan',
      title: 'Game 1: Pasangkan Kata',
      subtitle: 'Cocokkan Sinonim',
      done: progress.games.pasangkanDone,
      icon: Layers,
    },
    {
      id: 'lawan-kata',
      title: 'Game 2: Cari Lawan Kata',
      subtitle: 'Cocokkan Antonim',
      done: progress.games.lawanKataDone,
      icon: Gamepad2,
    },
    {
      id: 'tebak-gambar',
      title: 'Game 3: Tebak Foto Nyata',
      subtitle: 'Tebak dari Foto Realistis',
      done: progress.games.tebakGambarDone,
      icon: Camera,
    },
    {
      id: 'detektif-kalimat',
      title: 'Game 4: Detektif Kalimat',
      subtitle: 'Lengkapi Kalimat Konteks',
      done: progress.games.detektifKalimatDone,
      icon: SearchCheck,
    },
  ];

  const renderHighlightedClue = (sentence: string, word: string) => {
    const parts = sentence.split(word);
    if (parts.length < 2) return sentence;
    return (
      <>
        {parts[0]}
        <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-[#8E5D38] font-extrabold border border-amber-300">
          {word}
        </span>
        {parts.slice(1).join(word)}
      </>
    );
  };

  return (
    <div className="px-5 sm:px-10 py-8 space-y-8">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onNavigate('antonim');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Antonim</span>
        </button>

        <div className="flex items-center gap-3">
          {progress.studentName && (
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setChangingStudent((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#23292E] bg-[#F5E6D3] hover:bg-[#EAD4B9] border border-[#B57A4E]/35 transition-colors"
            >
              <UserCheck className="w-4 h-4 text-[#8E5D38]" aria-hidden="true" />
              <span>
                {progress.studentName} ({progress.studentClass || 'Kelas III'}) · Ganti
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onNavigate('quiz');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all"
          >
            <span>Lanjut ke Kuis 10 Soal</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Student Search Picker Gate */}
      {needsStudentSelection ? (
        <div className="space-y-4 animate-pop-in">
          <StudentSearchPicker
            records={studentRecords}
            selectedStudentId={progress.studentId}
            title="Pilih Namamu Sebelum Bermain!"
            subtitle="Cari nama lengkapmu di kolom pencarian di bawah ini agar skor permainanmu tercatat di Dasbor Guru."
            onSelectStudent={(record) => {
              playClickSound(soundEnabled);
              onSelectStudent(record);
              setChangingStudent(false);
            }}
          />
          {progress.studentName && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setChangingStudent(false)}
                className="px-5 py-2 rounded-full text-sm font-semibold text-[#23292E] bg-white border border-[#EAE2D6]"
              >
                Lanjutkan Bermain sebagai {progress.studentName}
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Header with Realistic Photo Showcase */}
          <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white via-[#F9FAFB] to-[#D7F0D1]/40 border border-[#EAE2D6] space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2">
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#23292E]">
                  Permainan <span className="text-[#6BAF5D]">Bantuan Kata</span>
                </h1>
                <p className="text-base font-semibold text-slate-700">
                  Halo <strong>{progress.studentName}</strong>! Pilih salah satu dari empat permainan seru untuk menguji pemahaman Sinonim &amp; Antonim.
                </p>
              </div>

              {/* Realistic Photo Duo Preview */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl overflow-hidden border-2 border-white shadow-sm h-24 sm:h-28">
                  <img
                    src={GAME_REAL_ICE}
                    alt="Foto realistis es batu dingin"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border-2 border-white shadow-sm h-24 sm:h-28">
                  <img
                    src={GAME_REAL_ELEPHANT}
                    alt="Foto realistis gajah di padang rumput"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4 Game Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {gameTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setActiveTab(tab.id);
                    }}
                    className={`p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between gap-2.5 ${
                      active
                        ? 'bg-[#6BAF5D] border-[#4E8A42] text-white shadow-sm'
                        : 'bg-white hover:bg-[#F5E6D3]/60 border-[#EAE2D6] text-[#23292E]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-white text-[#4E8A42]'
                            : 'bg-[#F5E6D3] text-[#8E5D38]'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-bold text-sm sm:text-base leading-tight truncate">
                          {tab.title}
                        </p>
                        <p className="text-xs font-semibold opacity-85 mt-0.5 truncate">
                          {tab.subtitle}
                        </p>
                      </div>
                    </div>
                    {tab.done && (
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${active ? 'text-white' : 'text-[#6BAF5D]'}`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Game Container */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE2D6] shadow-sm space-y-6">
            {activeTab === 'pasangkan' && (
              <div className="space-y-5 animate-pop-in">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#23292E]">
                    Game 1: Pasangkan Kata (Sinonim)
                  </h2>
                  <p className="text-base font-medium text-slate-600 mt-1">
                    Tarik atau pilih kata yang memiliki arti sama!
                  </p>
                </div>
                <WordMatchBoard
                  mode="sinonim"
                  rounds={GAME_SINONIM_ROUNDS}
                  soundEnabled={soundEnabled}
                  onCompleteRound={(pts) => onCompleteGame('pasangkan', pts)}
                />
              </div>
            )}

            {activeTab === 'lawan-kata' && (
              <div className="space-y-5 animate-pop-in">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#23292E]">
                    Game 2: Cari Lawan Kata (Antonim)
                  </h2>
                  <p className="text-base font-medium text-slate-600 mt-1">
                    Temukan pasangan kata yang memiliki arti berlawanan!
                  </p>
                </div>
                <WordMatchBoard
                  mode="antonim"
                  rounds={GAME_ANTONIM_ROUNDS}
                  soundEnabled={soundEnabled}
                  onCompleteRound={(pts) => onCompleteGame('lawanKata', pts)}
                />
              </div>
            )}

            {activeTab === 'tebak-gambar' && (
              <div className="space-y-6 animate-pop-in">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#23292E]">
                      Game 3: Tebak Foto Nyata
                    </h2>
                    <p className="text-base font-medium text-slate-600 mt-1">
                      Amati foto realistis di samping lalu pilih jawaban yang tepat!
                    </p>
                  </div>
                  <div className="flex items-center gap-4 font-display font-bold tabular-nums">
                    <span className="text-[#4E8A42] text-lg">Skor: {tgScore}</span>
                    {!tgFinished && (
                      <span className="text-slate-600 text-base">
                        Foto {tgIndex + 1} dari {TEBAK_GAMBAR_ITEMS.length}
                      </span>
                    )}
                  </div>
                </div>

                {!tgFinished ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 space-y-3">
                      <PictureGuessVisual visualType={currentTg.visualType} />
                      <p className="text-xs font-bold tracking-wider uppercase text-[#64748B] text-center">
                        Kategori: {currentTg.badgeText}
                      </p>
                    </div>

                    <div className="lg:col-span-7 space-y-5">
                      <div className="p-5 rounded-2xl bg-[#F5E6D3]/60 border border-[#EAE2D6]">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#23292E]">
                          {currentTg.question}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {currentTg.options.map((opt, idx) => {
                          const letter = String.fromCharCode(65 + idx);
                          const chosen = tgSelected === idx;
                          const isRight = idx === currentTg.correctIndex;

                          let btnStyle =
                            'bg-white hover:bg-[#F5E6D3]/50 border-[#EAE2D6] hover:border-[#6BAF5D] text-[#23292E]';
                          if (tgAnswered) {
                            if (isRight) {
                              btnStyle =
                                'bg-[#EFFAEA] border-[#6BAF5D] text-[#23292E] animate-celebrate';
                            } else if (chosen && !isRight) {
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
                              disabled={tgAnswered}
                              onClick={() => handleTgSelect(idx)}
                              className={`p-4 rounded-2xl border-2 font-display text-lg font-bold flex items-center justify-between gap-3 transition-all ${btnStyle}`}
                            >
                              <span className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-[#F5E6D3] text-[#23292E] flex items-center justify-center text-sm font-bold">
                                  {letter}
                                </span>
                                <span>{opt}</span>
                              </span>
                              {tgAnswered && isRight && (
                                <CheckCircle2 className="w-6 h-6 text-[#4E8A42] shrink-0" aria-hidden="true" />
                              )}
                              {tgAnswered && chosen && !isRight && (
                                <XCircle className="w-6 h-6 text-rose-600 shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {tgAnswered && (
                        <div
                          className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in ${
                            tgCorrect
                              ? 'bg-[#EFFAEA] border-[#6BAF5D]/40 text-[#23292E]'
                              : 'bg-[#F5E6D3]/80 border-[#B57A4E]/40 text-[#23292E]'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <Sparkles className="w-6 h-6 text-[#B57A4E] shrink-0 mt-0.5" aria-hidden="true" />
                            <div>
                              <p className="font-display font-bold text-base">
                                {tgCorrect ? 'Hebat! +20 Poin!' : 'Yuk perhatikan penjelasannya:'}
                              </p>
                              <p className="text-sm font-medium mt-0.5">
                                {currentTg.explanation}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={handleTgNext}
                            className="px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all shrink-0"
                          >
                            {tgIndex < TEBAK_GAMBAR_ITEMS.length - 1
                              ? 'Foto Berikutnya'
                              : 'Lihat Skor Game'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-8 rounded-3xl bg-[#EFFAEA] border border-[#6BAF5D]/40 text-center space-y-5 animate-pop-in">
                    <div className="w-16 h-16 rounded-2xl bg-[#6BAF5D] text-white flex items-center justify-center mx-auto">
                      <Trophy className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-3xl font-bold text-[#23292E]">
                        Hebat! Game Tebak Foto Selesai!
                      </h3>
                      <p className="text-lg font-semibold text-slate-700">
                        Skor akhirmu adalah <span className="text-[#4E8A42] font-bold">{tgScore}</span> dari {TEBAK_GAMBAR_ITEMS.length * 20} poin!
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleTgRestart}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6]"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>Main Tebak Foto Lagi</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound(soundEnabled);
                          setActiveTab('detektif-kalimat');
                        }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all"
                      >
                        <span>Coba Game 4: Detektif Kalimat</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* GAME 4: DETEKTIF KALIMAT */}
            {activeTab === 'detektif-kalimat' && (
              <div className="space-y-6 animate-pop-in">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#23292E]">
                      Game 4: Detektif Kalimat
                    </h2>
                    <p className="text-base font-medium text-slate-600 mt-1">
                      Baca petunjuk kalimat pertama, lalu temukan kata yang tepat untuk melengkapi kalimat kedua!
                    </p>
                  </div>
                  <div className="flex items-center gap-4 font-display font-bold tabular-nums">
                    <span className="text-[#4E8A42] text-lg">Skor: {dkScore}</span>
                    {!dkFinished && (
                      <span className="text-slate-600 text-base">
                        Kasus {dkIndex + 1} dari {DETEKTIF_KALIMAT_ITEMS.length}
                      </span>
                    )}
                  </div>
                </div>

                {!dkFinished ? (
                  <div className="space-y-5">
                    {/* Mission Card */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-[#E8F4FF]/80 border border-[#A7D8FF] space-y-2">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#1E5B88]">
                          Petunjuk · Cari {currentDk.mode} dari {currentDk.highlightedWord}
                        </p>
                        <p className="text-lg font-semibold text-[#23292E] leading-relaxed">
                          &ldquo;{renderHighlightedClue(currentDk.clueSentence, currentDk.highlightedWord)}&rdquo;
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-[#F5E6D3]/65 border border-[#B57A4E]/35 space-y-2">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#8E5D38]">
                          Lengkapi Kalimat Ini
                        </p>
                        <p className="text-lg font-semibold text-[#23292E] leading-relaxed">
                          &ldquo;{currentDk.targetSentenceBefore}{' '}
                          <span className="inline-block min-w-[92px] text-center px-3 py-0.5 rounded-lg border-2 border-dashed border-[#6BAF5D] bg-white font-display font-extrabold text-[#4E8A42]">
                            {dkAnswered
                              ? currentDk.options[currentDk.correctIndex]
                              : '.......'}
                          </span>{' '}
                          {currentDk.targetSentenceAfter}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Word Choices */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      {currentDk.options.map((opt, idx) => {
                        const chosen = dkSelected === idx;
                        const isRight = idx === currentDk.correctIndex;

                        let btnStyle =
                          'bg-white hover:bg-[#F5E6D3]/50 border-[#EAE2D6] hover:border-[#6BAF5D] text-[#23292E]';
                        if (dkAnswered) {
                          if (isRight) {
                            btnStyle =
                              'bg-[#EFFAEA] border-[#6BAF5D] text-[#23292E] animate-celebrate';
                          } else if (chosen && !isRight) {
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
                            disabled={dkAnswered}
                            onClick={() => handleDkSelect(idx)}
                            className={`p-4 rounded-2xl border-2 font-display text-lg font-bold flex items-center justify-center gap-2 transition-all ${btnStyle}`}
                          >
                            <span className="capitalize">{opt}</span>
                            {dkAnswered && isRight && (
                              <CheckCircle2 className="w-5 h-5 text-[#4E8A42] shrink-0" aria-hidden="true" />
                            )}
                            {dkAnswered && chosen && !isRight && (
                              <XCircle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {dkAnswered && (
                      <div
                        className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in ${
                          dkCorrect
                            ? 'bg-[#EFFAEA] border-[#6BAF5D]/40 text-[#23292E]'
                            : 'bg-[#F5E6D3]/80 border-[#B57A4E]/40 text-[#23292E]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Sparkles className="w-6 h-6 text-[#B57A4E] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <p className="font-display font-bold text-base">
                              {dkCorrect ? 'Kasus Terpecahkan! +20 Poin!' : 'Yuk simak penjelasannya:'}
                            </p>
                            <p className="text-sm font-medium mt-0.5">
                              {currentDk.explanation}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleDkNext}
                          className="px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all shrink-0"
                        >
                          {dkIndex < DETEKTIF_KALIMAT_ITEMS.length - 1
                            ? 'Kasus Berikutnya'
                            : 'Lihat Skor Detektif'}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-8 rounded-3xl bg-[#EFFAEA] border border-[#6BAF5D]/40 text-center space-y-5 animate-pop-in">
                    <div className="w-16 h-16 rounded-2xl bg-[#6BAF5D] text-white flex items-center justify-center mx-auto">
                      <Trophy className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-3xl font-bold text-[#23292E]">
                        Keren! Misi Detektif Kalimat Selesai!
                      </h3>
                      <p className="text-lg font-semibold text-slate-700">
                        Skor akhirmu adalah <span className="text-[#4E8A42] font-bold">{dkScore}</span> dari {DETEKTIF_KALIMAT_ITEMS.length * 20} poin!
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleDkRestart}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6]"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>Main Detektif Kalimat Lagi</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound(soundEnabled);
                          onNavigate('quiz');
                        }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all"
                      >
                        <span>Lanjut ke Kuis Akhir</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};
