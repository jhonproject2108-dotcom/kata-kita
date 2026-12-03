import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, GripVertical, RotateCcw, Sparkles } from 'lucide-react';
import { MatchingRound } from '../data/learningData';
import { playClickSound, playCorrectSound, playVictorySound, playWrongSound } from '../utils/sound';

interface WordMatchBoardProps {
  mode: 'sinonim' | 'antonim';
  rounds: MatchingRound[];
  soundEnabled: boolean;
  onCompleteRound: (earnedPoints: number) => void;
}

function shuffleItems<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const WordMatchBoard: React.FC<WordMatchBoardProps> = ({
  mode,
  rounds,
  soundEnabled,
  onCompleteRound,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [draggedRightId, setDraggedRightId] = useState<string | null>(null);
  const [dragOverLeftId, setDragOverLeftId] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<{ leftId: string; rightId: string } | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string>(
    mode === 'sinonim'
      ? 'Klik dua kartu yang artinya sama, atau tarik kartu kanan ke kartu kiri!'
      : 'Klik dua kartu yang artinya berlawanan, atau tarik kartu kanan ke kartu kiri!'
  );
  const [score, setScore] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const currentRound = rounds[roundIdx];

  const shuffledRightCards = useMemo(() => {
    const items = currentRound.pairs.map((p) => ({
      id: p.id,
      word: p.right,
    }));
    return shuffleItems(items);
  }, [currentRound, shuffleSeed]);

  useEffect(() => {
    setMatchedIds([]);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setDraggedRightId(null);
    setDragOverLeftId(null);
    setWrongFlash(null);
  }, [roundIdx, shuffleSeed, mode]);

  const isRoundComplete = matchedIds.length === currentRound.pairs.length;

  const evaluateMatch = (leftId: string, rightId: string) => {
    if (matchedIds.includes(leftId) || matchedIds.includes(rightId)) return;

    const leftPair = currentRound.pairs.find((p) => p.id === leftId);
    const rightPair = currentRound.pairs.find((p) => p.id === rightId);
    if (!leftPair || !rightPair) return;

    if (leftId === rightId) {
      const nextMatched = [...matchedIds, leftId];
      const nextScore = score + 25;
      setMatchedIds(nextMatched);
      setScore(nextScore);
      setSelectedLeftId(null);
      setSelectedRightId(null);

      const connector = mode === 'sinonim' ? '=' : '><';
      setFeedbackMessage(
        `Benar! ${leftPair.left} ${connector} ${rightPair.right}. Kamu mendapat +25 poin!`
      );

      if (nextMatched.length === currentRound.pairs.length) {
        playVictorySound(soundEnabled);
        onCompleteRound(nextScore);
      } else {
        playCorrectSound(soundEnabled);
      }
    } else {
      playWrongSound(soundEnabled);
      setWrongFlash({ leftId, rightId });
      setFeedbackMessage(
        mode === 'sinonim'
          ? `Belum tepat, "${leftPair.left}" dan "${rightPair.right}" tidak sama artinya. Coba pasangan lain!`
          : `Belum tepat, "${leftPair.left}" bukan lawan kata dari "${rightPair.right}". Coba lagi ya!`
      );
      setSelectedLeftId(null);
      setSelectedRightId(null);
      setTimeout(() => setWrongFlash(null), 450);
    }
  };

  const handleClickLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    playClickSound(soundEnabled);
    if (selectedRightId) {
      evaluateMatch(id, selectedRightId);
    } else {
      setSelectedLeftId((prev) => (prev === id ? null : id));
    }
  };

  const handleClickRight = (id: string) => {
    if (matchedIds.includes(id)) return;
    playClickSound(soundEnabled);
    if (selectedLeftId) {
      evaluateMatch(selectedLeftId, id);
    } else {
      setSelectedRightId((prev) => (prev === id ? null : id));
    }
  };

  const handleDragStart = (e: React.DragEvent<HTMLButtonElement>, rightId: string) => {
    setDraggedRightId(rightId);
    e.dataTransfer.setData('text/plain', rightId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDropOnLeft = (e: React.DragEvent<HTMLButtonElement>, leftId: string) => {
    e.preventDefault();
    setDragOverLeftId(null);
    const rightId = draggedRightId || e.dataTransfer.getData('text/plain');
    setDraggedRightId(null);
    if (rightId) {
      evaluateMatch(leftId, rightId);
    }
  };

  const accentTheme =
    mode === 'sinonim'
      ? {
          boxBg: 'bg-[#E8F4FF] border-[#A7D8FF]',
          selectedLeft: 'bg-[#6BAF5D] text-white border-[#4E8A42]',
          selectedRight: 'bg-[#B57A4E] text-white border-[#8E5D38]',
        }
      : {
          boxBg: 'bg-[#F5E6D3]/70 border-[#B57A4E]/40',
          selectedLeft: 'bg-[#6BAF5D] text-white border-[#4E8A42]',
          selectedRight: 'bg-[#B57A4E] text-white border-[#8E5D38]',
        };

  return (
    <div className="space-y-6">
      {/* Round Selector & Score */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {rounds.map((r, idx) => (
            <button
              key={r.title}
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setRoundIdx(idx);
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                roundIdx === idx
                  ? 'bg-[#23292E] text-white'
                  : 'bg-[#F5E6D3]/60 text-[#23292E] hover:bg-[#F5E6D3]'
              }`}
            >
              {r.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="font-display font-bold text-lg text-[#4E8A42] tabular-nums">
            Skor: {score}
          </span>
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              setShuffleSeed((s) => s + 1);
              setFeedbackMessage('Kartu sudah diacak ulang. Ayo pasangkan lagi!');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Acak Ulang</span>
          </button>
        </div>
      </div>

      {/* Live Feedback Banner */}
      <div className={`p-4 rounded-2xl border ${accentTheme.boxBg} flex items-center gap-3`}>
        <Sparkles className="w-5 h-5 text-[#B57A4E] shrink-0" aria-hidden="true" />
        <p className="font-semibold text-[#23292E] text-sm sm:text-base">{feedbackMessage}</p>
      </div>

      {/* Two-column Matching Arena */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-[#64748B] px-1">
            Kata Awal (Lepaskan kartu di sini atau klik)
          </h3>
          <div className="space-y-3">
            {currentRound.pairs.map((pair) => {
              const matched = matchedIds.includes(pair.id);
              const selected = selectedLeftId === pair.id;
              const isDragOver = dragOverLeftId === pair.id;
              const isWrong = wrongFlash?.leftId === pair.id;

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={matched}
                  onClick={() => handleClickLeft(pair.id)}
                  onDragOver={(e) => {
                    if (!matched) {
                      e.preventDefault();
                      setDragOverLeftId(pair.id);
                    }
                  }}
                  onDragLeave={() => setDragOverLeftId(null)}
                  onDrop={(e) => handleDropOnLeft(e, pair.id)}
                  className={`w-full p-4 sm:p-5 rounded-2xl border-2 font-display text-xl font-bold flex items-center justify-between gap-3 transition-all ${
                    matched
                      ? 'bg-[#EFFAEA] border-[#6BAF5D] text-[#23292E] animate-celebrate'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-900 animate-gentle-shake'
                        : isDragOver
                          ? 'bg-[#F5E6D3] border-[#B57A4E] scale-[1.01] text-[#23292E]'
                          : selected
                            ? accentTheme.selectedLeft
                            : 'bg-white hover:bg-[#F5E6D3]/40 border-[#EAE2D6] text-[#23292E]'
                  }`}
                >
                  <span>{pair.left}</span>
                  {matched ? (
                    <span className="inline-flex items-center gap-1.5 text-base font-bold text-[#4E8A42]">
                      <span>{mode === 'sinonim' ? '=' : '><'}</span>
                      <span>{pair.right}</span>
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="text-xs font-sans font-bold text-slate-400">
                      {isDragOver ? 'Lepaskan!' : selected ? 'Dipilih' : 'Pilih'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-[#64748B] px-1">
            {mode === 'sinonim'
              ? 'Kartu Pasangan Sinonim (Seret atau klik)'
              : 'Kartu Lawan Kata (Seret atau klik)'}
          </h3>
          <div className="space-y-3">
            {shuffledRightCards.map((card) => {
              const matched = matchedIds.includes(card.id);
              const selected = selectedRightId === card.id;
              const isWrong = wrongFlash?.rightId === card.id;

              return (
                <button
                  key={card.id}
                  type="button"
                  disabled={matched}
                  draggable={!matched}
                  onDragStart={(e) => handleDragStart(e, card.id)}
                  onDragEnd={() => {
                    setDraggedRightId(null);
                    setDragOverLeftId(null);
                  }}
                  onClick={() => handleClickRight(card.id)}
                  className={`w-full p-4 sm:p-5 rounded-2xl border-2 font-display text-xl font-bold flex items-center justify-between gap-3 transition-all ${
                    matched
                      ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-60 cursor-default'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-900 animate-gentle-shake'
                        : selected
                          ? accentTheme.selectedRight
                          : 'bg-white hover:bg-[#E8F4FF]/60 border-[#EAE2D6] text-[#23292E] cursor-grab active:cursor-grabbing'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {!matched && (
                      <GripVertical className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                    <span>{card.word}</span>
                  </span>
                  {matched ? (
                    <CheckCircle2 className="w-5 h-5 text-[#6BAF5D]" aria-hidden="true" />
                  ) : (
                    <span className="text-xs font-sans font-bold text-slate-400">
                      {selected ? 'Dipilih' : 'Seret / Klik'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Round Complete Banner */}
      {isRoundComplete && (
        <div className="p-6 rounded-2xl bg-[#EFFAEA] border border-[#6BAF5D]/50 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
          <div>
            <h4 className="font-display text-xl font-bold text-[#23292E]">
              Hore! Semua kartu di {currentRound.title} berhasil dipasangkan!
            </h4>
            <p className="text-sm font-medium text-slate-700 mt-0.5">
              Kamu hebat! Coba babak berikutnya atau lanjutkan permainan lainnya.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {roundIdx < rounds.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setRoundIdx((prev) => prev + 1);
                }}
                className="px-5 py-2.5 rounded-full font-semibold text-sm text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] transition-all"
              >
                Main Babak Berikutnya
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setShuffleSeed((s) => s + 1);
              }}
              className="px-5 py-2.5 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6]"
            >
              Main Lagi
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
