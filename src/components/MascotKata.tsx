import React from 'react';
import { MASCOT_IMAGE_PATH } from '../data/learningData';

interface MascotKataProps {
  message: string;
  title?: string;
  mood?: 'happy' | 'encourage' | 'celebrate';
}

export const MascotKata: React.FC<MascotKataProps> = ({
  message,
  title = 'KATA Berkata',
  mood = 'happy',
}) => {
  const frameTone =
    mood === 'celebrate'
      ? 'bg-[#EFFAEA] border-[#6BAF5D]/40'
      : mood === 'encourage'
        ? 'bg-[#F5E6D3]/70 border-[#B57A4E]/35'
        : 'bg-[#E8F4FF] border-[#A7D8FF]';

  const titleColor =
    mood === 'celebrate'
      ? 'text-[#3F7A34]'
      : mood === 'encourage'
        ? 'text-[#8E5D38]'
        : 'text-[#1E5B88]';

  return (
    <div
      className={`flex flex-col sm:flex-row items-center gap-4 p-4 sm:p-5 rounded-2xl border ${frameTone} transition-colors duration-200`}
    >
      <div className="shrink-0 w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white border-2 border-white shadow-sm animate-float-slow">
        <img
          src={MASCOT_IMAGE_PATH}
          alt="Maskot KATA si Buku Lucu"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 text-center sm:text-left">
        <p className={`font-display text-base font-bold ${titleColor} mb-0.5`}>
          {title}
        </p>
        <p className="text-[#23292E] text-sm sm:text-base leading-relaxed font-medium">
          {message}
        </p>
      </div>
    </div>
  );
};
