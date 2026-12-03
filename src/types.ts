export type PageId =
  | 'home'
  | 'sinonim'
  | 'antonim'
  | 'games'
  | 'quiz'
  | 'results'
  | 'teacher'
  | 'developer';

export type GameTabId = 'pasangkan' | 'lawan-kata' | 'tebak-gambar' | 'detektif-kalimat';

export interface SinonimExample {
  id: string;
  wordA: string;
  wordB: string;
  captionA: string;
  captionB: string;
  sentence: string;
  contextNote?: string;
  illustrationKey:
    | 'senang-gembira'
    | 'pintar-pandai'
    | 'indah-cantik'
    | 'cepat-lekas'
    | 'rajin-giat'
    | 'bahagia-sukacita'
    | 'melihat-memandang'
    | 'besar-luas';
  imagePath?: string;
}

export interface AntonimExample {
  id: string;
  wordA: string;
  wordB: string;
  captionA: string;
  captionB: string;
  sentence: string;
  illustrationKey:
    | 'besar-kecil'
    | 'tinggi-rendah'
    | 'panjang-pendek'
    | 'panas-dingin'
    | 'rajin-malas'
    | 'terang-gelap'
    | 'cepat-lambat'
    | 'bersih-kotor'
    | 'senang-sedih'
    | 'siang-malam';
}

export interface QuizQuestion {
  id: number;
  category: 'sinonim' | 'antonim';
  targetWord: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  completed: boolean;
  score: number;
  correctCount: number;
  wrongCount: number;
  stars: number;
  percentage: number;
  sinonimCorrect?: number;
  antonimCorrect?: number;
  completedAt: string;
}

export interface LearningProgress {
  studentId: string;
  studentName: string;
  studentClass: string;
  soundEnabled: boolean;
  musicEnabled: boolean;
  brightness: number;
  sinonimLearned: boolean;
  sinonimPracticeDone: boolean;
  antonimLearned: boolean;
  antonimPracticeDone: boolean;
  games: {
    pasangkanDone: boolean;
    lawanKataDone: boolean;
    tebakGambarDone: boolean;
    detektifKalimatDone: boolean;
    pasangkanScore: number;
    lawanKataScore: number;
    tebakGambarScore: number;
    detektifKalimatScore: number;
    bestGameScore: number;
  };
  quiz: QuizResult | null;
}

export interface StudentRecord {
  id: string;
  studentName: string;
  className: string;
  sinonimLearned: boolean;
  sinonimPracticeDone: boolean;
  antonimLearned: boolean;
  antonimPracticeDone: boolean;
  games: {
    pasangkanDone: boolean;
    lawanKataDone: boolean;
    tebakGambarDone: boolean;
    detektifKalimatDone: boolean;
    pasangkanScore: number;
    lawanKataScore: number;
    tebakGambarScore: number;
    detektifKalimatScore: number;
  };
  quiz: QuizResult | null;
  starsEarned: number;
  overallPercent: number;
  lastUpdated: string;
}
