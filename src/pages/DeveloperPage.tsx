import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Gamepad2,
  GraduationCap,
  Home,
  Instagram,
  Phone,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { MINECRAFT_SKY_VILLAGE_BG } from '../data/learningData';
import { PageId } from '../types';
import { playClickSound } from '../utils/sound';

interface DeveloperPageProps {
  soundEnabled: boolean;
  onNavigate: (page: PageId) => void;
}

export const DeveloperPage: React.FC<DeveloperPageProps> = ({
  soundEnabled,
  onNavigate,
}) => {
  const portals: {
    id: PageId;
    label: string;
    desc: string;
    icon: typeof Home;
  }[] = [
    {
      id: 'home',
      label: 'Beranda Siswa',
      desc: 'Halaman utama dan pencarian nama siswa',
      icon: Home,
    },
    {
      id: 'sinonim',
      label: 'Materi 1: Sinonim',
      desc: '8 kartu kata bersinonim + latihan',
      icon: BookOpen,
    },
    {
      id: 'antonim',
      label: 'Materi 2: Antonim',
      desc: '10 kartu lawan kata + latihan',
      icon: BookOpen,
    },
    {
      id: 'games',
      label: '4 Permainan Kata',
      desc: 'Pasangkan, Lawan Kata, Tebak Foto & Detektif Kalimat',
      icon: Gamepad2,
    },
    {
      id: 'quiz',
      label: 'Kuis Kelas 3 MI',
      desc: '10 soal evaluasi pemahaman akhir',
      icon: Trophy,
    },
    {
      id: 'teacher',
      label: 'Portal Dasbor Guru',
      desc: 'Pantau hasil nilai siswa (login guru)',
      icon: GraduationCap,
    },
  ];

  return (
    <div className="px-5 sm:px-10 py-8 space-y-8">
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
      </div>

      {/* Developer Profile Banner */}
      <section className="relative rounded-3xl overflow-hidden border border-[#EAE2D6] bg-white shadow-sm">
        <div className="relative h-36 sm:h-44 overflow-hidden">
          <img
            src={MINECRAFT_SKY_VILLAGE_BG}
            alt="Latar dunia belajar Bantuan Kata"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#23292E]/75 via-[#23292E]/25 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A7D8FF]">
              LAMAN PENGEMBANG WEBSITE
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold mt-0.5">
              Bantuan Kata — Kelas 3 MI
            </h1>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4E8A42]">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>Profil Pengembang Media Pembelajaran</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#23292E]">
              Muhammad Fajar Abdillah
            </h2>
            <p className="text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
              Media pembelajaran digital interaktif Bahasa Indonesia untuk siswa kelas 3 Madrasah Ibtidaiyah (MI) dengan topik{' '}
              <strong className="text-[#23292E]">Mengenal Sinonim dan Antonim</strong>. Dirancang ramah anak, interaktif untuk papan tulis digital maupun perangkat belajar mandiri, serta dilengkapi Dasbor Guru untuk pemantauan hasil belajar.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
            <a
              href="https://wa.me/6281231505126"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#EFFAEA] hover:bg-[#DFF5D5] border border-[#6BAF5D]/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#6BAF5D] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3F7A34]">
                    Nomor WhatsApp
                  </p>
                  <p className="font-display text-lg font-extrabold text-[#23292E] tabular-nums">
                    081231505126
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#3F7A34] shrink-0" aria-hidden="true" />
            </a>

            <a
              href="https://instagram.com/fajarr.ab_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F5E6D3]/60 hover:bg-[#F5E6D3] border border-[#B57A4E]/35 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#B57A4E] text-white flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8E5D38]">
                    Akun Instagram
                  </p>
                  <p className="font-display text-lg font-extrabold text-[#23292E]">
                    @fajarr.ab_
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8E5D38] shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Quick Portal Directory */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#23292E]">
          Akses Cepat Halaman &amp; Portal
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  onNavigate(portal.id);
                }}
                className="group p-5 rounded-2xl bg-white hover:bg-[#F5E6D3]/40 border border-[#EAE2D6] hover:border-[#6BAF5D] text-left transition-all flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#E8F4FF] text-[#1E5B88] flex items-center justify-center shrink-0 group-hover:bg-[#6BAF5D] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#23292E]">
                      {portal.label}
                    </p>
                    <p className="text-xs font-medium text-slate-600 mt-0.5">
                      {portal.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#6BAF5D] shrink-0 mt-1" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
