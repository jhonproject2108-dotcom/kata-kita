import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { MINECRAFT_LIBRARY_BG } from '../data/learningData';

interface TeacherAuthGateProps {
  onBackToHome: () => void;
}

function formatAuthError(code: string): string {
  switch (code) {
    case 'auth/invalid-email':
      return 'Format alamat email tidak valid.';
    case 'auth/user-disabled':
      return 'Akun guru ini dinonaktifkan.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Email atau kata sandi salah. Silakan periksa kembali atau daftar akun baru.';
    case 'auth/email-already-in-use':
      return 'Email ini sudah terdaftar. Silakan masuk melalui tab Masuk Akun.';
    case 'auth/weak-password':
      return 'Kata sandi minimal harus terdiri dari 6 karakter.';
    case 'auth/operation-not-allowed':
      return 'Metode login ini belum diaktifkan di Firebase Console (jelajah-kata-9c8f2 > Authentication > Sign-in method).';
    case 'auth/unauthorized-domain':
      return 'Domain pratinjau ini belum ditambahkan ke Authorized Domains di Firebase Console (Authentication > Settings > Authorized domains).';
    case 'auth/popup-closed-by-user':
      return 'Jendela login Google ditutup sebelum selesai.';
    default:
      return 'Terjadi kendala saat masuk. Pastikan koneksi internet aktif dan metode login sudah diaktifkan di Firebase.';
  }
}

export const TeacherAuthGate: React.FC<TeacherAuthGateProps> = ({
  onBackToHome,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        const cred = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        if (fullName.trim()) {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        }
      }
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: string }).code)
          : '';
      setErrorMsg(formatAuthError(code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: string }).code)
          : '';
      setErrorMsg(formatAuthError(code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-5 sm:px-10 py-8 sm:py-12">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-[#23292E] bg-white hover:bg-[#F5E6D3] border border-[#EAE2D6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Beranda Siswa</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white rounded-3xl border border-[#EAE2D6] shadow-sm overflow-hidden">
        {/* Left Minecraft Study Room Visual */}
        <div className="lg:col-span-5 relative min-h-[240px] bg-[#23292E]">
          <img
            src={MINECRAFT_LIBRARY_BG}
            alt="Ruang belajar guru bergaya voxel Minecraft"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#23292E]/90 via-[#23292E]/45 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A7D8FF]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Portal Khusus Guru</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Akses Dasbor Pemantauan Kelas 3
            </h2>
            <p className="text-sm text-slate-200 font-medium">
              Masuk dengan akun guru untuk melihat hasil kuis, skor permainan, dan mengelola daftar siswa Kelas III A, III B, dan III C.
            </p>
          </div>
        </div>

        {/* Right Auth Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#23292E]">
              {mode === 'login' ? 'Masuk ke Portal Guru' : 'Daftar Akun Guru Baru'}
            </h1>
            <p className="text-sm font-medium text-slate-600">
              Siswa tidak perlu login untuk bermain; akun ini hanya untuk Bapak/Ibu Guru.
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="inline-flex p-1 rounded-full bg-[#F5E6D3]/60">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-colors ${
                mode === 'login'
                  ? 'bg-[#6BAF5D] text-white'
                  : 'text-[#23292E] hover:bg-white/70'
              }`}
            >
              Masuk Akun
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
              }}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-colors ${
                mode === 'register'
                  ? 'bg-[#6BAF5D] text-white'
                  : 'text-[#23292E] hover:bg-white/70'
              }`}
            >
              Daftar Akun Guru
            </button>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-sm font-medium">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{errorMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="teacher-name"
                  className="text-sm font-bold text-[#23292E] block"
                >
                  Nama Lengkap Guru
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="teacher-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Ibu Siti Aminah, S.Pd."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE2D6] focus:border-[#6BAF5D] focus:outline-none text-sm font-semibold text-[#23292E]"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="teacher-email"
                className="text-sm font-bold text-[#23292E] block"
              >
                Email Guru
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="teacher-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="guru@madrasah.sch.id"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE2D6] focus:border-[#6BAF5D] focus:outline-none text-sm font-semibold text-[#23292E]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="teacher-password"
                className="text-sm font-bold text-[#23292E] block"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="teacher-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAE2D6] focus:border-[#6BAF5D] focus:outline-none text-sm font-semibold text-[#23292E]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-base text-white bg-[#6BAF5D] hover:bg-[#5A9E4D] disabled:opacity-60 transition-all"
            >
              {mode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>{loading ? 'Memproses...' : 'Masuk ke Dasbor Guru'}</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{loading ? 'Mendaftarkan...' : 'Buat Akun & Masuk'}</span>
                </>
              )}
            </button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#EAE2D6]" />
            <span className="shrink mx-3 text-xs font-bold uppercase text-slate-400">
              Atau
            </span>
            <div className="flex-grow border-t border-[#EAE2D6]" />
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full font-semibold text-sm text-[#23292E] bg-white hover:bg-[#F5E6D3]/60 border border-[#EAE2D6] transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
              />
            </svg>
            <span>Masuk dengan Akun Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};
