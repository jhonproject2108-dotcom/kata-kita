import { get, onValue, ref, remove, set } from 'firebase/database';
import { rtdb } from '../firebase';
import { StudentRecord } from '../types';

const STUDENTS_PATH = 'students';

export async function syncStudentRecordToFirebase(
  record: StudentRecord
): Promise<boolean> {
  try {
    await set(ref(rtdb, `${STUDENTS_PATH}/${record.id}`), record);
    return true;
  } catch {
    return false;
  }
}

export async function deleteStudentRecordFromFirebase(
  studentId: string
): Promise<boolean> {
  try {
    await remove(ref(rtdb, `${STUDENTS_PATH}/${studentId}`));
    return true;
  } catch {
    return false;
  }
}

export async function fetchFirebaseStudentsOnce(): Promise<{
  records: StudentRecord[] | null;
  error: string | null;
}> {
  try {
    const snap = await get(ref(rtdb, STUDENTS_PATH));
    if (!snap.exists()) {
      return { records: [], error: null };
    }
    const val = snap.val() as Record<string, StudentRecord>;
    return { records: Object.values(val), error: null };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Firebase sync unavailable';
    return { records: null, error: msg };
  }
}

export function subscribeToFirebaseStudents(
  onData: (records: StudentRecord[]) => void,
  onError: (errMsg: string) => void
): () => void {
  const studentsRef = ref(rtdb, STUDENTS_PATH);
  const unsubscribe = onValue(
    studentsRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        onData([]);
        return;
      }
      const raw = snapshot.val() as Record<string, StudentRecord>;
      const list = Object.values(raw).filter((item) => item && item.id && item.studentName);
      onData(list);
    },
    (error) => {
      onError(error.message || 'Gagal sinkronisasi dengan Firebase Realtime Database.');
    }
  );
  return unsubscribe;
}
