import React from 'react';
import {
  GAME_REAL_ELEPHANT,
  GAME_REAL_ICE,
  PictureGuessItem,
} from '../data/learningData';

interface PictureGuessVisualProps {
  visualType: PictureGuessItem['visualType'];
}

export const PictureGuessVisual: React.FC<PictureGuessVisualProps> = ({
  visualType,
}) => {
  switch (visualType) {
    case 'ice':
      return (
        <div className="w-full h-56 rounded-2xl overflow-hidden border border-[#EAE2D6] bg-sky-50 relative shadow-xs">
          <img
            src={GAME_REAL_ICE}
            alt="Foto realistis es batu dingin di atas meja kayu"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
      );
    case 'clean-ice':
      return (
        <div className="w-full h-56 rounded-2xl overflow-hidden border border-[#EAE2D6] bg-sky-50 relative shadow-xs">
          <img
            src={GAME_REAL_ICE}
            alt="Foto realistis es batu jernih dan bersih di meja kayu"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-110"
          />
        </div>
      );
    case 'elephant':
      return (
        <div className="w-full h-56 rounded-2xl overflow-hidden border border-[#EAE2D6] bg-emerald-50 relative shadow-xs">
          <img
            src={GAME_REAL_ELEPHANT}
            alt="Foto realistis gajah bertubuh besar di padang rumput"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
      );
    case 'meadow-wide':
      return (
        <div className="w-full h-56 rounded-2xl overflow-hidden border border-[#EAE2D6] bg-emerald-50 relative shadow-xs">
          <img
            src={GAME_REAL_ELEPHANT}
            alt="Foto realistis padang rumput hijau yang luas"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-bottom"
          />
        </div>
      );
    case 'bright-sky':
      return (
        <div className="w-full h-56 rounded-2xl overflow-hidden border border-[#EAE2D6] bg-sky-50 relative shadow-xs">
          <img
            src={GAME_REAL_ELEPHANT}
            alt="Foto realistis langit cerah terang di siang hari"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>
      );
    case 'tall-mountain':
      return (
        <div className="w-full h-56 rounded-2xl overflow-hidden border border-[#EAE2D6] bg-emerald-50 relative shadow-xs">
          <img
            src={GAME_REAL_ELEPHANT}
            alt="Foto realistis pegunungan tinggi di bawah langit biru"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[center_22%]"
          />
        </div>
      );
    default:
      return null;
  }
};
