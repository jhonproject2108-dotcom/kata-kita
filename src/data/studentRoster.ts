export interface RosterStudent {
  id: string;
  studentName: string;
  className: 'Kelas III A' | 'Kelas III B' | 'Kelas III C';
}

function makeStudentId(className: string, name: string): string {
  const cls = className.toLowerCase().replace(/\s+/g, '-');
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  return `${cls}--${slug}`;
}

const KELAS_3A_NAMES = [
  'Muhammad Alif Ramadhan',
  'Aisyah Putri Maharani',
  'Rizky Maulana Pratama',
  'Siti Nur Aulia',
  'Fajar Aditya Saputra',
  'Nabila Zahra Putri',
  'Ahmad Farhan Hidayat',
  'Dinda Ayu Lestari',
  'Bagas Dwi Prakoso',
  'Nurul Safitri Amelia',
  'Rafi Akbar Firmansyah',
  'Intan Permata Sari',
  'Ilham Kurniawan',
  'Syifa Azzahra Rahma',
  'Reza Pahlevi Nugroho',
  'Anisa Fitri Handayani',
  'Dimas Arya Pratama',
  'Putri Wulandari',
  'Ardiansyah Putra Wijaya',
  'Zahra Khairunnisa',
  'Bima Cahya Ramadhan',
  'Laila Nur Fadilah',
  'Andika Saputra',
  'Citra Maharani Dewi',
  'Hafiz Alfarizi',
  'Melati Ayu Safira',
  'Yoga Pratama Putra',
  'Rania Oktaviani',
  'Galang Ramadhan Firmansyah',
  'Fitria Ningsih',
];

const KELAS_3B_NAMES = [
  'Aldi Firmansyah',
  'Khansa Amalia Putri',
  'Daffa Rizqullah Akbar',
  'Nadia Rahmawati',
  'Muhammad Rafli Hakim',
  'Salsa Bila Maharani',
  'Arkan Dwi Saputra',
  'Vina Aprilia Sari',
  'Fauzan Al Ghifari',
  'Tiara Puspita Dewi',
  'Kevin Aditya Prakoso',
  'Nur Aini Syahputri',
  'Rendra Kurniawan',
  'Amira Zahwa Putri',
  'Wahyu Hidayatullah',
  'Shinta Maharani',
  'Zidan Alfarizi',
  'Riska Amelia Putri',
  'Farrel Dwi Nugraha',
  'Luthfia Nabila',
  'Aditya Bagus Setiawan',
  'Nisa Rahmadani',
  'Rizal Fadillah',
  'Bella Apriliani',
  'Muhammad Iqbal Maulana',
  'Rara Puspitasari',
  'Syahrul Ramadhan',
  'Dewi Anggraini',
  'Hafiz Maulana Akbar',
  'Wulan Sari Aprilia',
];

const KELAS_3C_NAMES = [
  'Muhammad Zaki Alfarizi',
  'Ayu Lestari Permatasari',
  'Fikri Ramadhan',
  'Salma Nur Azizah',
  'Rian Dwi Pratama',
  'Keisya Putri Ananda',
  'Ahmad Zulfikar',
  'Nanda Aprilia Putri',
  'Deni Kurniawan',
  'Fatimah Azzahra',
  'Arya Nugraha Saputra',
  'Salsabila Nuraini',
  'Muhammad Ridho Pratama',
  'Caca Amelia Rahma',
  'Alif Fadillah Maulana',
  'Niken Puspita Sari',
  'Rafi Muhammad Ilyas',
  'Desi Anggraini Putri',
  'Daffa Al Ghifari',
  'Nurul Hidayati',
  'Bagus Setiawan',
  'Aulia Rahma Safitri',
  'M. Farhan Akbar',
  'Dwi Oktaviani',
  'Fathur Rohman',
  'Nadia Putri Lestari',
  'Gilang Maulana',
  'Siti Khadijah Rahma',
  'Rehan Aditya Firmansyah',
  'Vania Maharani Putri',
];

export const INITIAL_STUDENT_ROSTER: RosterStudent[] = [
  ...KELAS_3A_NAMES.map((studentName) => ({
    id: makeStudentId('Kelas III A', studentName),
    studentName,
    className: 'Kelas III A' as const,
  })),
  ...KELAS_3B_NAMES.map((studentName) => ({
    id: makeStudentId('Kelas III B', studentName),
    studentName,
    className: 'Kelas III B' as const,
  })),
  ...KELAS_3C_NAMES.map((studentName) => ({
    id: makeStudentId('Kelas III C', studentName),
    studentName,
    className: 'Kelas III C' as const,
  })),
];

export { makeStudentId };
