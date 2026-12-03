import React from 'react';
import { AntonimExample, SinonimExample } from '../types';

interface SinonimVisualProps {
  illustrationKey: SinonimExample['illustrationKey'];
  imagePath?: string;
}

export const SinonimVisual: React.FC<SinonimVisualProps> = ({ illustrationKey, imagePath }) => {
  if (imagePath) {
    return (
      <div className="relative w-full h-44 rounded-xl overflow-hidden bg-sky-50 border border-sky-100">
        <img
          src={imagePath}
          alt="Ilustrasi anak senang dan gembira"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  switch (illustrationKey) {
    case 'pintar-pandai':
      return (
        <div className="w-full h-44 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center p-4">
          <svg viewBox="0 0 260 130" className="w-full h-full" role="img" aria-label="Ilustrasi Pintar dan Pandai">
            {/* Open Book */}
            <rect x="30" y="65" width="88" height="44" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
            <line x1="74" y1="67" x2="74" y2="107" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="42" y1="78" x2="65" y2="78" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <line x1="42" y1="88" x2="63" y2="88" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <line x1="83" y1="78" x2="106" y2="78" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <line x1="83" y1="88" x2="104" y2="88" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            {/* Bright Lightbulb */}
            <circle cx="74" cy="34" r="18" fill="#FDE047" stroke="#EA580C" strokeWidth="3" />
            <rect x="67" y="51" width="14" height="7" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <line x1="74" y1="7" x2="74" y2="13" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
            <line x1="46" y1="22" x2="52" y2="26" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
            <line x1="102" y1="22" x2="96" y2="26" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
            {/* Equals badge */}
            <circle cx="136" cy="66" r="14" fill="#0284C7" />
            <text x="136" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">=</text>
            {/* Abacus / Star Board */}
            <rect x="162" y="34" width="76" height="74" rx="12" fill="#FEF9C3" stroke="#EAB308" strokeWidth="3" />
            <text x="200" y="65" textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800">2 + 3 = 5</text>
            <path d="M200 76 L204 84 L213 85 L206 91 L208 100 L200 95 L192 100 L194 91 L187 85 L196 84 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          </svg>
        </div>
      );
    case 'indah-cantik':
      return (
        <div className="w-full h-44 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center p-4">
          <svg viewBox="0 0 260 130" className="w-full h-full" role="img" aria-label="Ilustrasi Indah dan Cantik">
            <rect x="10" y="96" width="240" height="24" rx="8" fill="#86EFAC" />
            {/* Flower Left */}
            <line x1="70" y1="56" x2="70" y2="104" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <circle cx="58" cy="48" r="11" fill="#F472B6" />
            <circle cx="82" cy="48" r="11" fill="#F472B6" />
            <circle cx="70" cy="36" r="11" fill="#F472B6" />
            <circle cx="70" cy="60" r="11" fill="#F472B6" />
            <circle cx="70" cy="48" r="9" fill="#FACC15" />
            {/* Equals */}
            <circle cx="130" cy="64" r="14" fill="#16A34A" />
            <text x="130" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">=</text>
            {/* Butterfly Right */}
            <ellipse cx="177" cy="49" rx="16" ry="13" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
            <ellipse cx="207" cy="49" rx="16" ry="13" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
            <ellipse cx="180" cy="68" rx="12" ry="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
            <ellipse cx="204" cy="68" rx="12" ry="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
            <rect x="189" y="38" width="6" height="40" rx="3" fill="#1E293B" />
          </svg>
        </div>
      );
    case 'cepat-lekas':
      return (
        <div className="w-full h-44 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center p-4">
          <svg viewBox="0 0 260 130" className="w-full h-full" role="img" aria-label="Ilustrasi Cepat dan Lekas">
            {/* Speed Lines */}
            <line x1="20" y1="48" x2="52" y2="48" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
            <line x1="14" y1="64" x2="46" y2="64" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            <line x1="24" y1="80" x2="56" y2="80" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
            {/* Running Sneaker */}
            <path d="M56 82 C62 60, 82 58, 92 70 L114 76 C120 78, 120 90, 110 90 L56 90 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3" />
            <rect x="54" y="88" width="66" height="9" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
            {/* Equals */}
            <circle cx="142" cy="68" r="14" fill="#EA580C" />
            <text x="142" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">=</text>
            {/* Stopwatch */}
            <circle cx="204" cy="70" r="28" fill="#FFFFFF" stroke="#EA580C" strokeWidth="4" />
            <rect x="197" y="34" width="14" height="8" rx="3" fill="#EA580C" />
            <line x1="204" y1="70" x2="204" y2="52" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="204" y1="70" x2="218" y2="76" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'rajin-giat':
      return (
        <div className="w-full h-44 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center p-4">
          <svg viewBox="0 0 260 130" className="w-full h-full" role="img" aria-label="Ilustrasi Rajin dan Giat">
            {/* Watering Can & Plant */}
            <rect x="44" y="82" width="46" height="28" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            <path d="M67 82 L67 48" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="55" cy="58" rx="12" ry="7" fill="#22C55E" />
            <ellipse cx="79" cy="52" rx="12" ry="7" fill="#22C55E" />
            {/* Equals */}
            <circle cx="130" cy="66" r="14" fill="#16A34A" />
            <text x="130" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">=</text>
            {/* Stack of Books + Trophy */}
            <rect x="165" y="88" width="68" height="16" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
            <rect x="170" y="70" width="58" height="16" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            <rect x="176" y="52" width="46" height="16" rx="4" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
            <path d="M199 24 L203 33 L212 34 L205 40 L207 49 L199 44 L191 49 L193 40 L186 34 L195 33 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          </svg>
        </div>
      );
    case 'bahagia-sukacita':
      return (
        <div className="w-full h-44 rounded-xl bg-yellow-50 border border-yellow-100 flex items-center justify-center p-4">
          <svg viewBox="0 0 260 130" className="w-full h-full" role="img" aria-label="Ilustrasi Bahagia dan Sukacita">
            <circle cx="68" cy="66" r="32" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
            <circle cx="57" cy="58" r="4" fill="#1E293B" />
            <circle cx="79" cy="58" r="4" fill="#1E293B" />
            <path d="M54 73 Q68 88 82 73" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="130" cy="66" r="14" fill="#F59E0B" />
            <text x="130" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">=</text>
            <circle cx="192" cy="66" r="32" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
            <path d="M177 56 Q182 50 187 56" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <path d="M197 56 Q202 50 207 56" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <path d="M177 70 Q192 90 207 70 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          </svg>
        </div>
      );
    case 'melihat-memandang':
      return (
        <div className="w-full h-44 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center p-4">
          <svg viewBox="0 0 260 130" className="w-full h-full" role="img" aria-label="Ilustrasi Melihat dan Memandang">
            {/* Eye / Magnifier */}
            <ellipse cx="68" cy="66" rx="34" ry="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
            <circle cx="68" cy="66" r="13" fill="#0EA5E9" />
            <circle cx="68" cy="66" r="6" fill="#0F172A" />
            <circle cx="72" cy="62" r="2.5" fill="#FFFFFF" />
            <circle cx="130" cy="66" r="14" fill="#0284C7" />
            <text x="130" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">=</text>
            {/* Rainbow View */}
            <path d="M162 92 A36 36 0 0 1 234 92" fill="none" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
            <path d="M170 92 A28 28 0 0 1 226 92" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
            <path d="M178 92 A20 20 0 0 1 218 92" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
            <path d="M186 92 A12 12 0 0 1 210 92" fill="none" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'besar-luas':
      return (
        <div className="w-full h-44 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center p-4">
          <svg viewBox="0 0 260 130" className="w-full h-full" role="img" aria-label="Ilustrasi Besar dan Luas">
            {/* Big Ball */}
            <circle cx="66" cy="66" r="34" fill="#FB923C" stroke="#C2410C" strokeWidth="3.5" />
            <path d="M40 48 Q66 64 92 48" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M66 32 L66 100" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="130" cy="66" r="14" fill="#EA580C" />
            <text x="130" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">=</text>
            {/* Wide Field */}
            <rect x="160" y="38" width="84" height="56" rx="10" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
            <line x1="202" y1="38" x2="202" y2="94" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="202" cy="66" r="11" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          </svg>
        </div>
      );
    default:
      return null;
  }
};

interface AntonimVisualProps {
  illustrationKey: AntonimExample['illustrationKey'];
}

export const AntonimVisual: React.FC<AntonimVisualProps> = ({ illustrationKey }) => {
  switch (illustrationKey) {
    case 'besar-kecil':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-sky-50 border border-sky-100 p-2" role="img" aria-label="Gajah Besar dan Semut Kecil">
          <rect x="0" y="98" width="280" height="32" rx="6" fill="#86EFAC" />
          {/* Big Elephant */}
          <ellipse cx="72" cy="68" rx="40" ry="30" fill="#94A3B8" stroke="#334155" strokeWidth="3" />
          <circle cx="104" cy="54" r="20" fill="#94A3B8" stroke="#334155" strokeWidth="3" />
          <ellipse cx="92" cy="54" rx="11" ry="15" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" />
          <path d="M122 58 Q134 62 128 76" fill="none" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <circle cx="111" cy="49" r="3" fill="#0F172A" />
          <rect x="46" y="88" width="12" height="16" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <rect x="78" y="88" width="12" height="16" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <text x="72" y="24" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="800">BESAR</text>
          {/* Divider */}
          <line x1="152" y1="16" x2="152" y2="114" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Tiny Ant */}
          <circle cx="204" cy="94" r="6" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
          <circle cx="215" cy="94" r="5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
          <circle cx="225" cy="92" r="5.5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
          <circle cx="227" cy="90" r="1.5" fill="#FFFFFF" />
          <text x="215" y="24" textAnchor="middle" fill="#EA580C" fontSize="13" fontWeight="800">KECIL</text>
        </svg>
      );
    case 'tinggi-rendah':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-emerald-50 border border-emerald-100 p-2" role="img" aria-label="Pohon Tinggi dan Semak Rendah">
          <rect x="0" y="102" width="280" height="28" rx="6" fill="#86EFAC" />
          {/* Tall Tree */}
          <rect x="66" y="42" width="14" height="62" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <circle cx="73" cy="36" r="24" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <text x="112" y="34" fill="#15803D" fontSize="12" fontWeight="800">TINGGI</text>
          <line x1="152" y1="16" x2="152" y2="114" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Low Bush */}
          <circle cx="198" cy="92" r="13" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="216" cy="90" r="15" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="233" cy="93" r="12" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <text x="215" y="34" textAnchor="middle" fill="#EA580C" fontSize="12" fontWeight="800">RENDAH</text>
        </svg>
      );
    case 'panjang-pendek':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-amber-50 border border-amber-100 p-2" role="img" aria-label="Pensil Panjang dan Pendek">
          <text x="140" y="26" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">PANJANG</text>
          <rect x="24" y="34" width="206" height="20" rx="4" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          <polygon points="230,34 252,44 230,54" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
          <text x="140" y="80" textAnchor="middle" fill="#EA580C" fontSize="12" fontWeight="800">PENDEK</text>
          <rect x="86" y="88" width="84" height="20" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <polygon points="170,88 190,98 170,108" fill="#FDE68A" stroke="#0369A1" strokeWidth="2.5" />
        </svg>
      );
    case 'panas-dingin':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-orange-50 border border-orange-100 p-2" role="img" aria-label="Api Panas dan Es Batu Dingin">
          {/* Flame */}
          <path d="M74 26 C95 52, 102 74, 92 94 C84 106, 62 106, 54 94 C44 76, 58 48, 74 26 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <path d="M74 52 C85 66, 86 84, 74 96 C62 84, 63 66, 74 52 Z" fill="#FDE047" />
          <text x="74" y="120" textAnchor="middle" fill="#C2410C" fontSize="12" fontWeight="800">PANAS</text>
          <line x1="140" y1="16" x2="140" y2="114" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Ice Cubes */}
          <rect x="176" y="54" width="38" height="38" rx="8" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="200" y="38" width="36" height="36" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <text x="206" y="120" textAnchor="middle" fill="#0284C7" fontSize="12" fontWeight="800">DINGIN</text>
        </svg>
      );
    case 'rajin-malas':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-emerald-50 border border-emerald-100 p-2" role="img" aria-label="Rajin dan Malas">
          {/* Diligent Book + Star */}
          <rect x="34" y="42" width="76" height="54" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="3" />
          <line x1="72" y1="42" x2="72" y2="96" stroke="#16A34A" strokeWidth="2.5" />
          <path d="M72 18 L75 26 L84 27 L77 32 L79 41 L72 36 L65 41 L67 32 L60 27 L69 26 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <text x="72" y="118" textAnchor="middle" fill="#15803D" fontSize="12" fontWeight="800">RAJIN</text>
          <line x1="140" y1="16" x2="140" y2="114" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Sleepy Cloud Zzz */}
          <rect x="172" y="64" width="72" height="30" rx="15" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <text x="208" y="50" textAnchor="middle" fill="#64748B" fontSize="18" fontWeight="800">Z z z</text>
          <text x="208" y="118" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="800">MALAS</text>
        </svg>
      );
    case 'terang-gelap':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-slate-50 border border-slate-200 p-2" role="img" aria-label="Terang dan Gelap">
          <rect x="12" y="12" width="120" height="106" rx="12" fill="#FEF9C3" />
          <circle cx="72" cy="54" r="22" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <rect x="64" y="75" width="16" height="10" rx="3" fill="#94A3B8" />
          <text x="72" y="106" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="800">TERANG</text>
          <rect x="148" y="12" width="120" height="106" rx="12" fill="#1E293B" />
          <circle cx="208" cy="54" r="22" fill="#475569" stroke="#94A3B8" strokeWidth="2.5" />
          <rect x="200" y="75" width="16" height="10" rx="3" fill="#94A3B8" />
          <text x="208" y="106" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="800">GELAP</text>
        </svg>
      );
    case 'cepat-lambat':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-sky-50 border border-sky-100 p-2" role="img" aria-label="Kelinci Cepat dan Kura-kura Lambat">
          {/* Fast Rabbit Icon */}
          <ellipse cx="66" cy="70" rx="22" ry="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="60" cy="40" rx="6" ry="16" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="74" cy="42" rx="6" ry="15" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="20" y1="62" x2="36" y2="62" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="16" y1="74" x2="34" y2="74" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
          <text x="68" y="114" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">CEPAT</text>
          <line x1="140" y1="16" x2="140" y2="114" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Slow Turtle */}
          <path d="M174 82 A28 24 0 0 1 230 82 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="240" cy="74" r="9" fill="#4ADE80" stroke="#14532D" strokeWidth="2.5" />
          <rect x="182" y="82" width="10" height="11" rx="3" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <rect x="212" y="82" width="10" height="11" rx="3" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <text x="208" y="114" textAnchor="middle" fill="#15803D" fontSize="12" fontWeight="800">LAMBAT</text>
        </svg>
      );
    case 'bersih-kotor':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-sky-50 border border-sky-100 p-2" role="img" aria-label="Bersih dan Kotor">
          {/* Clean Shoe */}
          <path d="M40 82 C44 62, 62 60, 72 70 L94 76 C100 78, 100 88, 90 88 L40 88 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <rect x="38" y="86" width="62" height="8" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <path d="M84 36 L86 42 L92 44 L86 46 L84 52 L82 46 L76 44 L82 42 Z" fill="#FACC15" />
          <text x="68" y="114" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">BERSIH</text>
          <line x1="140" y1="16" x2="140" y2="114" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Muddy Shoe */}
          <path d="M174 82 C178 62, 196 60, 206 70 L228 76 C234 78, 234 88, 224 88 L174 88 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="192" cy="80" rx="10" ry="6" fill="#92400E" />
          <ellipse cx="216" cy="84" rx="9" ry="5" fill="#78350F" />
          <text x="204" y="114" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">KOTOR</text>
        </svg>
      );
    case 'senang-sedih':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-amber-50 border border-amber-100 p-2" role="img" aria-label="Senang dan Sedih">
          <circle cx="72" cy="58" r="28" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="62" cy="52" r="3.5" fill="#1E293B" />
          <circle cx="82" cy="52" r="3.5" fill="#1E293B" />
          <path d="M59 64 Q72 78 85 64" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <text x="72" y="112" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="800">SENANG</text>
          <line x1="140" y1="16" x2="140" y2="114" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
          <circle cx="208" cy="58" r="28" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <circle cx="198" cy="52" r="3.5" fill="#1E293B" />
          <circle cx="218" cy="52" r="3.5" fill="#1E293B" />
          <path d="M196 72 Q208 60 220 72" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <text x="208" y="112" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">SEDIH</text>
        </svg>
      );
    case 'siang-malam':
      return (
        <svg viewBox="0 0 280 130" className="w-full h-40 rounded-xl bg-sky-50 border border-sky-100 p-2" role="img" aria-label="Siang dan Malam">
          <rect x="12" y="12" width="120" height="106" rx="12" fill="#BAE6FD" />
          <circle cx="72" cy="54" r="22" fill="#FACC15" stroke="#EA580C" strokeWidth="3" />
          <text x="72" y="104" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">SIANG</text>
          <rect x="148" y="12" width="120" height="106" rx="12" fill="#1E1B4B" />
          <path d="M214 34 A20 20 0 1 0 224 72 A15 15 0 1 1 214 34 Z" fill="#FDE047" />
          <circle cx="182" cy="42" r="2.5" fill="#FFFFFF" />
          <circle cx="242" cy="48" r="2.5" fill="#FFFFFF" />
          <text x="208" y="104" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="800">MALAM</text>
        </svg>
      );
    default:
      return null;
  }
};
