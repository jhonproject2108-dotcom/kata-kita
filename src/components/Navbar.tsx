import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Music,
  RotateCcw,
  Settings,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  soundEnabled: boolean;
  musicEnabled: boolean;
  brightness: number;
  onNavigate: (page: PageId) => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onChangeBrightness: (value: number) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'sinonim', label: 'Sinonim' },
  { id: 'antonim', label: 'Antonim' },
  { id: 'games', label: 'Permainan' },
  { id: 'quiz', label: 'Kuis' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  soundEnabled,
  musicEnabled,
  brightness,
  onNavigate,
  onToggleSound,
  onToggleMusic,
  onChangeBrightness,
}) => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!settingsOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [settingsOpen]);

  return (
    <header className="bg-[#F9FAFB]/95 backdrop-blur-sm border-b border-[#EAE2D6] relative z-30">
      <div className="px-5 sm:px-10 h-18 py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Plain Brand Text Only (No Graphic Logo Icon) */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-left group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6BAF5D] rounded-lg"
        >
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#23292E] group-hover:text-[#4E8A42] transition-colors">
            Bantuan Kata
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-semibold"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.id ||
              (currentPage === 'results' && item.id === 'quiz');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6BAF5D] ${
                  isActive
                    ? 'text-[#23292E] border-[#6BAF5D] font-bold'
                    : 'text-slate-600 border-transparent hover:text-[#23292E] hover:border-[#B57A4E]/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Right Bar — Cog Settings + Dasbor Guru */}
        <div className="flex items-center gap-2.5 shrink-0" ref={settingsRef}>
          <div className="relative">
            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-label="Pengaturan Suara dan Pencahayaan"
              aria-expanded={settingsOpen}
              title="Pengaturan Musik, Suara & Pencahayaan"
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                settingsOpen
                  ? 'bg-[#23292E] text-white border-[#23292E]'
                  : 'bg-white hover:bg-[#F5E6D3] text-[#23292E] border-[#EAE2D6]'
              }`}
            >
              <Settings
                className={`w-5 h-5 transition-transform duration-300 ${
                  settingsOpen ? 'rotate-90' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {settingsOpen && (
              <div
                className="absolute right-0 mt-2.5 w-72 sm:w-80 rounded-2xl bg-white border border-[#EAE2D6] shadow-xl p-5 space-y-4 z-50 animate-pop-in"
                role="dialog"
                aria-label="Pengaturan Tampilan dan Audio"
              >
                <div className="flex items-center justify-between border-b border-[#EAE2D6] pb-2.5">
                  <p className="font-display text-base font-bold text-[#23292E]">
                    Pengaturan Web
                  </p>
                  <button
                    type="button"
                    onClick={() => onChangeBrightness(100)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#4E8A42] hover:underline"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Reset Cahaya</span>
                  </button>
                </div>

                {/* Toggle Musik Latar */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#E8F4FF] text-[#1E5B88] flex items-center justify-center shrink-0">
                      <Music className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#23292E]">Musik Permainan</p>
                      <p className="text-xs text-slate-500">Lagu latar otomatis</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleMusic}
                    aria-pressed={musicEnabled}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      musicEnabled
                        ? 'bg-[#6BAF5D] text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {musicEnabled ? 'Nyala' : 'Mati'}
                  </button>
                </div>

                {/* Toggle Efek Suara */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#F5E6D3] text-[#8E5D38] flex items-center justify-center shrink-0">
                      {soundEnabled ? (
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <VolumeX className="w-4 h-4" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#23292E]">Efek Suara</p>
                      <p className="text-xs text-slate-500">Suara klik &amp; jawaban</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleSound}
                    aria-pressed={soundEnabled}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      soundEnabled
                        ? 'bg-[#6BAF5D] text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {soundEnabled ? 'Nyala' : 'Mati'}
                  </button>
                </div>

                {/* Slider Pencahayaan */}
                <div className="space-y-2 pt-1 border-t border-[#EAE2D6]">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="brightness-slider"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#23292E]"
                    >
                      <Sun className="w-4 h-4 text-amber-500" aria-hidden="true" />
                      <span>Pencahayaan Layar</span>
                    </label>
                    <span className="text-xs font-bold text-[#4E8A42] tabular-nums">
                      {brightness}%
                    </span>
                  </div>
                  <input
                    id="brightness-slider"
                    type="range"
                    min={70}
                    max={115}
                    step={5}
                    value={brightness}
                    onChange={(e) => onChangeBrightness(Number(e.target.value))}
                    className="w-full accent-[#6BAF5D] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                    <span>Redup (70%)</span>
                    <span>Normal (100%)</span>
                    <span>Terang</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('teacher')}
            className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm transition-all duration-150 active:translate-y-0.5 whitespace-nowrap shrink-0 ${
              currentPage === 'teacher'
                ? 'bg-[#23292E] text-white shadow-sm'
                : 'bg-[#6BAF5D] hover:bg-[#5A9E4D] text-white shadow-sm'
            }`}
          >
            <span>Dasbor Guru</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Row */}
      <nav
        aria-label="Navigasi Seluler"
        className="flex md:hidden items-center justify-around px-3 py-2 border-t border-[#EAE2D6] bg-[#F5E6D3]/40 overflow-x-auto gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            currentPage === item.id ||
            (currentPage === 'results' && item.id === 'quiz');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#6BAF5D] text-white'
                  : 'text-slate-700 hover:bg-[#EAE2D6]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
