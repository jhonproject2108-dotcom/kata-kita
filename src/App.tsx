import { useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signOut } from 'firebase/auth';
import { Instagram, Phone, UserCheck } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { TeacherAuthGate } from './components/TeacherAuthGate';
import { MINECRAFT_MEADOW_BG } from './data/learningData';
import { auth } from './firebase';
import { AntonimPage } from './pages/AntonimPage';
import { DeveloperPage } from './pages/DeveloperPage';
import { GamesPage } from './pages/GamesPage';
import { HomePage } from './pages/HomePage';
import { QuizPage } from './pages/QuizPage';
import { ResultsPage } from './pages/ResultsPage';
import { SinonimPage } from './pages/SinonimPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';
import { LearningProgress, PageId, QuizResult, StudentRecord } from './types';
import {
  deleteStudentRecordFromFirebase,
  subscribeToFirebaseStudents,
  syncStudentRecordToFirebase,
} from './utils/firebaseSync';
import {
  playClickSound,
  resumeAudioOnInteraction,
  startBackgroundMusic,
  stopBackgroundMusic,
} from './utils/sound';
import {
  addStudentRecordToRoster,
  loadProgress,
  loadStudentRecords,
  progressToStudentRecord,
  resetProgressStorage,
  saveProgress,
  saveStudentRecords,
  studentRecordToProgress,
  syncActiveStudentToRecords,
} from './utils/storage';

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'sinonim', label: 'Materi Sinonim' },
  { id: 'antonim', label: 'Materi Antonim' },
  { id: 'games', label: 'Permainan Kata' },
  { id: 'quiz', label: 'Kuis Kelas 3' },
  { id: 'teacher', label: 'Dasbor Guru' },
  { id: 'developer', label: 'Laman Pengembang' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [progress, setProgress] = useState<LearningProgress>(() => loadProgress());
  const [studentRecords, setStudentRecords] = useState<StudentRecord[]>(() =>
    loadStudentRecords()
  );
  const [teacherUser, setTeacherUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [firebaseSyncStatus, setFirebaseSyncStatus] = useState<'synced' | 'local'>('local');
  const [quizKey, setQuizKey] = useState(0);

  // Auto-play cheerful background music when visiting website and resume smoothly on first interaction
  useEffect(() => {
    if (progress.musicEnabled) {
      startBackgroundMusic();
    } else {
      stopBackgroundMusic();
    }

    const handleFirstInteraction = () => {
      resumeAudioOnInteraction(progress.musicEnabled);
    };

    window.addEventListener('pointerdown', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [progress.musicEnabled]);

  useEffect(() => {
    return () => {
      stopBackgroundMusic();
    };
  }, []);

  // Listen to Firebase Auth state for Teacher Portal
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setTeacherUser(user);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Persist active student progress locally and sync to Firebase when student is active
  useEffect(() => {
    saveProgress(progress);
    const updatedRecords = syncActiveStudentToRecords(progress);
    setStudentRecords(updatedRecords);

    const record = progressToStudentRecord(progress);
    if (record && (record.overallPercent > 0 || record.quiz?.completed)) {
      syncStudentRecordToFirebase(record).then((ok) => {
        if (ok) setFirebaseSyncStatus('synced');
      });
    }
  }, [progress]);

  // Subscribe to Firebase Realtime Database updates when teacher is signed in
  useEffect(() => {
    if (!teacherUser) return;
    const unsub = subscribeToFirebaseStudents(
      (remoteList) => {
        setFirebaseSyncStatus('synced');
        if (remoteList.length > 0) {
          setStudentRecords((prev) => {
            const map = new Map<string, StudentRecord>();
            prev.forEach((item) => map.set(item.id, item));
            remoteList.forEach((remote) => {
              const existing = map.get(remote.id);
              if (
                !existing ||
                remote.overallPercent >= existing.overallPercent ||
                Boolean(remote.quiz?.completed)
              ) {
                map.set(remote.id, remote);
              }
            });
            const merged = Array.from(map.values());
            saveStudentRecords(merged);
            return merged;
          });
        }
      },
      () => {
        setFirebaseSyncStatus('local');
      }
    );
    return () => unsub();
  }, [teacherUser]);

  const handleNavigate = (page: PageId) => {
    playClickSound(progress.soundEnabled);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      if (nextSound) {
        playClickSound(true);
      }
      return {
        ...prev,
        soundEnabled: nextSound,
      };
    });
  };

  const handleToggleMusic = () => {
    setProgress((prev) => {
      const nextMusic = !prev.musicEnabled;
      if (prev.soundEnabled) {
        playClickSound(true);
      }
      if (nextMusic) {
        resumeAudioOnInteraction(true);
      } else {
        stopBackgroundMusic();
      }
      return {
        ...prev,
        musicEnabled: nextMusic,
      };
    });
  };

  const handleChangeBrightness = (value: number) => {
    const clamped = Math.min(115, Math.max(70, value));
    setProgress((prev) => ({
      ...prev,
      brightness: clamped,
    }));
  };

  const handleSelectStudent = (record: StudentRecord) => {
    setProgress(
      studentRecordToProgress(
        record,
        progress.soundEnabled,
        progress.musicEnabled,
        progress.brightness
      )
    );
  };

  const handleMarkSinonimLearned = () => {
    setProgress((prev) => ({
      ...prev,
      sinonimLearned: true,
    }));
  };

  const handleMarkSinonimPractice = () => {
    setProgress((prev) => ({
      ...prev,
      sinonimLearned: true,
      sinonimPracticeDone: true,
    }));
  };

  const handleMarkAntonimLearned = () => {
    setProgress((prev) => ({
      ...prev,
      antonimLearned: true,
    }));
  };

  const handleMarkAntonimPractice = () => {
    setProgress((prev) => ({
      ...prev,
      antonimLearned: true,
      antonimPracticeDone: true,
    }));
  };

  const handleCompleteGame = (
    game: 'pasangkan' | 'lawanKata' | 'tebakGambar' | 'detektifKalimat',
    score: number
  ) => {
    setProgress((prev) => ({
      ...prev,
      games: {
        ...prev.games,
        pasangkanDone:
          game === 'pasangkan' ? true : prev.games.pasangkanDone,
        lawanKataDone:
          game === 'lawanKata' ? true : prev.games.lawanKataDone,
        tebakGambarDone:
          game === 'tebakGambar' ? true : prev.games.tebakGambarDone,
        detektifKalimatDone:
          game === 'detektifKalimat' ? true : prev.games.detektifKalimatDone,
        pasangkanScore:
          game === 'pasangkan'
            ? Math.max(prev.games.pasangkanScore, score)
            : prev.games.pasangkanScore,
        lawanKataScore:
          game === 'lawanKata'
            ? Math.max(prev.games.lawanKataScore, score)
            : prev.games.lawanKataScore,
        tebakGambarScore:
          game === 'tebakGambar'
            ? Math.max(prev.games.tebakGambarScore, score)
            : prev.games.tebakGambarScore,
        detektifKalimatScore:
          game === 'detektifKalimat'
            ? Math.max(prev.games.detektifKalimatScore, score)
            : prev.games.detektifKalimatScore,
        bestGameScore: Math.max(prev.games.bestGameScore, score),
      },
    }));
  };

  const handleUpdateStudentName = (name: string) => {
    setProgress((prev) => ({
      ...prev,
      studentName: name,
    }));
  };

  const handleFinishQuiz = (result: QuizResult) => {
    setProgress((prev) => ({
      ...prev,
      quiz: result,
    }));
    setCurrentPage('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryQuiz = () => {
    setQuizKey((k) => k + 1);
    setCurrentPage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    playClickSound(progress.soundEnabled);
    const fresh = resetProgressStorage();
    setProgress({
      ...fresh,
      soundEnabled: progress.soundEnabled,
      musicEnabled: progress.musicEnabled,
      brightness: progress.brightness,
    });
  };

  const handleAddStudent = (studentName: string, className: string) => {
    const { records, newRecord } = addStudentRecordToRoster(studentName, className);
    setStudentRecords(records);
    syncStudentRecordToFirebase(newRecord).then((ok) => {
      if (ok) setFirebaseSyncStatus('synced');
    });
  };

  const handleDeleteRecord = (id: string) => {
    const next = studentRecords.filter((r) => r.id !== id);
    saveStudentRecords(next);
    setStudentRecords(next);
    deleteStudentRecordFromFirebase(id);
  };

  const handleTeacherSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore signout errors safely
    }
  };

  return (
    <div
      className="relative min-h-screen py-4 sm:py-8 px-2 sm:px-6 overflow-x-hidden transition-[filter] duration-150"
      style={{ filter: `brightness(${progress.brightness}%)` }}
    >
      {/* Minecraft Scenic Outer Background with Soft Sky Overlay */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <img
          src={MINECRAFT_MEADOW_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#E4F2FE]/60 backdrop-blur-[2px]" />
      </div>

      {/* Main Elevated Rounded Showcase Sheet */}
      <div className="max-w-6xl mx-auto rounded-[28px] bg-[#F9FAFB] shadow-[0_24px_60px_-15px_rgba(30,41,59,0.18)] border border-white/90 overflow-hidden flex flex-col min-h-[calc(100vh-4rem)]">
        <Navbar
          currentPage={currentPage}
          soundEnabled={progress.soundEnabled}
          musicEnabled={progress.musicEnabled}
          brightness={progress.brightness}
          onNavigate={handleNavigate}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
          onChangeBrightness={handleChangeBrightness}
        />

        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              progress={progress}
              studentRecords={studentRecords}
              onNavigate={handleNavigate}
              onToggleSound={handleToggleSound}
              onSelectStudent={handleSelectStudent}
              onResetProgress={handleResetProgress}
            />
          )}

          {currentPage === 'sinonim' && (
            <SinonimPage
              progress={progress}
              soundEnabled={progress.soundEnabled}
              onNavigate={handleNavigate}
              onMarkLearned={handleMarkSinonimLearned}
              onMarkPracticeDone={handleMarkSinonimPractice}
            />
          )}

          {currentPage === 'antonim' && (
            <AntonimPage
              progress={progress}
              soundEnabled={progress.soundEnabled}
              onNavigate={handleNavigate}
              onMarkLearned={handleMarkAntonimLearned}
              onMarkPracticeDone={handleMarkAntonimPractice}
            />
          )}

          {currentPage === 'games' && (
            <GamesPage
              progress={progress}
              studentRecords={studentRecords}
              soundEnabled={progress.soundEnabled}
              onNavigate={handleNavigate}
              onSelectStudent={handleSelectStudent}
              onCompleteGame={handleCompleteGame}
            />
          )}

          {currentPage === 'quiz' && (
            <QuizPage
              key={quizKey}
              progress={progress}
              studentRecords={studentRecords}
              soundEnabled={progress.soundEnabled}
              onSelectStudent={handleSelectStudent}
              onFinishQuiz={handleFinishQuiz}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'results' && (
            <ResultsPage
              progress={progress}
              soundEnabled={progress.soundEnabled}
              onUpdateStudentName={handleUpdateStudentName}
              onNavigate={handleNavigate}
              onRetryQuiz={handleRetryQuiz}
            />
          )}

          {currentPage === 'developer' && (
            <DeveloperPage
              soundEnabled={progress.soundEnabled}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'teacher' && (
            !authReady ? (
              <div className="p-16 text-center text-sm font-semibold text-slate-600">
                Memeriksa sesi guru...
              </div>
            ) : !teacherUser ? (
              <TeacherAuthGate onBackToHome={() => handleNavigate('home')} />
            ) : (
              <TeacherDashboardPage
                records={studentRecords}
                teacherEmail={teacherUser.email || ''}
                teacherName={teacherUser.displayName || ''}
                firebaseSyncStatus={firebaseSyncStatus}
                soundEnabled={progress.soundEnabled}
                onNavigate={handleNavigate}
                onSignOut={handleTeacherSignOut}
                onAddStudent={handleAddStudent}
                onDeleteRecord={handleDeleteRecord}
                onSelectStudentForSession={handleSelectStudent}
              />
            )
          )}
        </main>

        {/* Bottom Portal Bar + Developer Info */}
        <footer className="border-t border-[#EAE2D6] bg-white px-5 sm:px-10 py-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Brand & Tagline */}
            <div className="md:col-span-4 space-y-2">
              <p className="font-display text-lg font-extrabold text-[#23292E]">
                Bantuan Kata
              </p>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                Media Pembelajaran Bahasa Indonesia Kelas 3 MI — Mengenal Sinonim dan Antonim. Belajar Kata, Temukan Makna, Jadilah Penjelajah Bahasa!
              </p>
            </div>

            {/* Direct Navigation Links to Pages & Portals */}
            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                Navigasi Halaman &amp; Portal
              </p>
              <nav
                aria-label="Navigasi Portal Bawah"
                className="grid grid-cols-2 gap-x-4 gap-y-2"
              >
                {FOOTER_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavigate(link.id)}
                    className={`text-left text-xs sm:text-sm font-semibold transition-colors ${
                      currentPage === link.id
                        ? 'text-[#4E8A42] font-bold underline underline-offset-4'
                        : 'text-slate-700 hover:text-[#4E8A42]'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Developer Info Block */}
            <div className="md:col-span-4 rounded-2xl bg-[#F5E6D3]/55 border border-[#EAE2D6] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#8E5D38]">
                  Informasi Pengembang
                </p>
                <button
                  type="button"
                  onClick={() => handleNavigate('developer')}
                  className="text-xs font-bold text-[#4E8A42] hover:underline"
                >
                  Buka Laman
                </button>
              </div>
              <p className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-[#23292E]">
                <UserCheck className="w-4 h-4 text-[#6BAF5D] shrink-0" aria-hidden="true" />
                <span>Muhammad Fajar Abdillah</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-slate-700">
                <a
                  href="https://wa.me/6281231505126"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4E8A42] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#6BAF5D]" aria-hidden="true" />
                  <span>WA: 081231505126</span>
                </a>
                <a
                  href="https://instagram.com/fajarr.ab_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#8E5D38] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#B57A4E]" aria-hidden="true" />
                  <span>IG: @fajarr.ab_</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EAE2D6] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span>Bahasa Indonesia Kelas 3 Madrasah Ibtidaiyah (MI)</span>
            <span>Dikembangkan oleh Muhammad Fajar Abdillah</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
