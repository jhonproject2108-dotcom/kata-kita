import { INITIAL_STUDENT_ROSTER, makeStudentId } from '../data/studentRoster';
import { LearningProgress, StudentRecord } from '../types';

const STORAGE_KEY = 'petualangan_kata_mi3_progress_v4';
const TEACHER_RECORDS_KEY = 'petualangan_kata_mi3_teacher_records_v4';

export const DEFAULT_PROGRESS: LearningProgress = {
  studentId: '',
  studentName: '',
  studentClass: '',
  soundEnabled: true,
  musicEnabled: true,
  brightness: 100,
  sinonimLearned: false,
  sinonimPracticeDone: false,
  antonimLearned: false,
  antonimPracticeDone: false,
  games: {
    pasangkanDone: false,
    lawanKataDone: false,
    tebakGambarDone: false,
    detektifKalimatDone: false,
    pasangkanScore: 0,
    lawanKataScore: 0,
    tebakGambarScore: 0,
    detektifKalimatScore: 0,
    bestGameScore: 0,
  },
  quiz: null,
};

export function createEmptyStudentRecord(
  id: string,
  studentName: string,
  className: string
): StudentRecord {
  return {
    id,
    studentName,
    className,
    sinonimLearned: false,
    sinonimPracticeDone: false,
    antonimLearned: false,
    antonimPracticeDone: false,
    games: {
      pasangkanDone: false,
      lawanKataDone: false,
      tebakGambarDone: false,
      detektifKalimatDone: false,
      pasangkanScore: 0,
      lawanKataScore: 0,
      tebakGambarScore: 0,
      detektifKalimatScore: 0,
    },
    quiz: null,
    starsEarned: 0,
    overallPercent: 0,
    lastUpdated: '',
  };
}

export function loadProgress(): LearningProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      games: {
        ...DEFAULT_PROGRESS.games,
        ...(parsed.games || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: LearningProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function resetProgressStorage(): LearningProgress {
  const fresh = { ...DEFAULT_PROGRESS };
  saveProgress(fresh);
  return fresh;
}

export function calculateOverallPercent(progress: LearningProgress): number {
  let completedSteps = 0;
  const totalSteps = 9;

  if (progress.sinonimLearned) completedSteps += 1;
  if (progress.sinonimPracticeDone) completedSteps += 1;
  if (progress.antonimLearned) completedSteps += 1;
  if (progress.antonimPracticeDone) completedSteps += 1;
  if (progress.games.pasangkanDone) completedSteps += 1;
  if (progress.games.lawanKataDone) completedSteps += 1;
  if (progress.games.tebakGambarDone) completedSteps += 1;
  if (progress.games.detektifKalimatDone) completedSteps += 1;
  if (progress.quiz?.completed) completedSteps += 1;

  return Math.round((completedSteps / totalSteps) * 100);
}

export function calculateEarnedStars(progress: LearningProgress): number {
  let stars = 0;
  if (progress.sinonimLearned) stars += 1;
  if (progress.sinonimPracticeDone) stars += 1;
  if (progress.antonimLearned) stars += 1;
  if (progress.antonimPracticeDone) stars += 1;
  if (progress.games.pasangkanDone) stars += 1;
  if (progress.games.lawanKataDone) stars += 1;
  if (progress.games.tebakGambarDone) stars += 1;
  if (progress.games.detektifKalimatDone) stars += 1;
  if (progress.quiz?.completed) stars += progress.quiz.stars;
  return stars;
}

export function loadStudentRecords(): StudentRecord[] {
  const seeded = INITIAL_STUDENT_ROSTER.map((s) =>
    createEmptyStudentRecord(s.id, s.studentName, s.className)
  );
  if (typeof window === 'undefined') return seeded;
  try {
    const raw = window.localStorage.getItem(TEACHER_RECORDS_KEY);
    if (!raw) {
      saveStudentRecords(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      saveStudentRecords(seeded);
      return seeded;
    }
    const map = new Map<string, StudentRecord>();
    seeded.forEach((s) => map.set(s.id, s));
    (parsed as StudentRecord[]).forEach((r) => {
      if (r && r.id && r.studentName) {
        map.set(r.id, {
          ...createEmptyStudentRecord(r.id, r.studentName, r.className),
          ...r,
          games: {
            ...createEmptyStudentRecord(r.id, r.studentName, r.className).games,
            ...(r.games || {}),
          },
        });
      }
    });
    const merged = Array.from(map.values());
    saveStudentRecords(merged);
    return merged;
  } catch {
    return seeded;
  }
}

export function saveStudentRecords(records: StudentRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TEACHER_RECORDS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage issues safely
  }
}

export function progressToStudentRecord(progress: LearningProgress): StudentRecord | null {
  if (!progress.studentName.trim()) return null;
  const className = progress.studentClass || 'Kelas III A';
  const id = progress.studentId || makeStudentId(className, progress.studentName);
  return {
    id,
    studentName: progress.studentName.trim(),
    className,
    sinonimLearned: progress.sinonimLearned,
    sinonimPracticeDone: progress.sinonimPracticeDone,
    antonimLearned: progress.antonimLearned,
    antonimPracticeDone: progress.antonimPracticeDone,
    games: {
      pasangkanDone: progress.games.pasangkanDone,
      lawanKataDone: progress.games.lawanKataDone,
      tebakGambarDone: progress.games.tebakGambarDone,
      detektifKalimatDone: progress.games.detektifKalimatDone,
      pasangkanScore: progress.games.pasangkanScore,
      lawanKataScore: progress.games.lawanKataScore,
      tebakGambarScore: progress.games.tebakGambarScore,
      detektifKalimatScore: progress.games.detektifKalimatScore,
    },
    quiz: progress.quiz,
    starsEarned: calculateEarnedStars(progress),
    overallPercent: calculateOverallPercent(progress),
    lastUpdated: new Date().toISOString(),
  };
}

export function studentRecordToProgress(
  record: StudentRecord,
  soundEnabled: boolean,
  musicEnabled: boolean,
  brightness: number
): LearningProgress {
  return {
    studentId: record.id,
    studentName: record.studentName,
    studentClass: record.className,
    soundEnabled,
    musicEnabled,
    brightness,
    sinonimLearned: record.sinonimLearned,
    sinonimPracticeDone: record.sinonimPracticeDone,
    antonimLearned: record.antonimLearned,
    antonimPracticeDone: record.antonimPracticeDone,
    games: {
      pasangkanDone: record.games.pasangkanDone,
      lawanKataDone: record.games.lawanKataDone,
      tebakGambarDone: record.games.tebakGambarDone,
      detektifKalimatDone: Boolean(record.games.detektifKalimatDone),
      pasangkanScore: record.games.pasangkanScore,
      lawanKataScore: record.games.lawanKataScore,
      tebakGambarScore: record.games.tebakGambarScore,
      detektifKalimatScore: record.games.detektifKalimatScore || 0,
      bestGameScore: Math.max(
        record.games.pasangkanScore,
        record.games.lawanKataScore,
        record.games.tebakGambarScore,
        record.games.detektifKalimatScore || 0
      ),
    },
    quiz: record.quiz,
  };
}

export function syncActiveStudentToRecords(progress: LearningProgress): StudentRecord[] {
  const records = loadStudentRecords();
  const nextRecord = progressToStudentRecord(progress);
  if (!nextRecord) {
    return records;
  }

  const hasActivity =
    nextRecord.overallPercent > 0 ||
    nextRecord.games.pasangkanScore > 0 ||
    nextRecord.games.lawanKataScore > 0 ||
    nextRecord.games.tebakGambarScore > 0 ||
    nextRecord.games.detektifKalimatScore > 0 ||
    Boolean(nextRecord.quiz?.completed);

  if (!hasActivity && records.some((r) => r.id === nextRecord.id)) {
    return records;
  }

  const existingIndex = records.findIndex((r) => r.id === nextRecord.id);
  let updated: StudentRecord[];
  if (existingIndex >= 0) {
    updated = [...records];
    updated[existingIndex] = nextRecord;
  } else {
    updated = [nextRecord, ...records];
  }
  saveStudentRecords(updated);
  return updated;
}

export function addStudentRecordToRoster(
  studentName: string,
  className: string
): { records: StudentRecord[]; newRecord: StudentRecord } {
  const records = loadStudentRecords();
  const id = makeStudentId(className, studentName);
  const existing = records.find((r) => r.id === id);
  if (existing) {
    return { records, newRecord: existing };
  }
  const newRecord = createEmptyStudentRecord(id, studentName.trim(), className);
  const updated = [newRecord, ...records];
  saveStudentRecords(updated);
  return { records: updated, newRecord };
}
