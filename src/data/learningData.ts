import { AntonimExample, QuizQuestion, SinonimExample } from '../types';
import heroChildrenLearningImg from '../assets/images/hero_children_learning_1796314160123.jpg';
import mascotKataBookImg from '../assets/images/mascot_kata_book_1796314159267.jpg';
import sinonimSenangGembiraImg from '../assets/images/sinonim_senang_gembira_1796314161856.jpg';
import minecraftSkyVillageBgImg from '../assets/images/minecraft_sky_village_bg_1796316033358.jpg';
import minecraftMeadowHorizonBgImg from '../assets/images/minecraft_meadow_horizon_bg_1796316033694.jpg';
import minecraftLibraryRoomBgImg from '../assets/images/minecraft_library_room_bg_1796316033442.jpg';
import cardMcSinonimImg from '../assets/images/card_mc_sinonim_1796317589987.jpg';
import cardMcAntonimImg from '../assets/images/card_mc_antonim_1796317590186.jpg';
import cardMcPermainanImg from '../assets/images/card_mc_permainan_1796317590128.jpg';
import cardMcKuisImg from '../assets/images/card_mc_kuis_1796317590998.jpg';
import gameRealIceCubesImg from '../assets/images/game_real_ice_cubes_1796317590727.jpg';
import gameRealElephantMeadowImg from '../assets/images/game_real_elephant_meadow_1796317591927.jpg';

export const HERO_IMAGE_PATH = heroChildrenLearningImg;
export const MASCOT_IMAGE_PATH = mascotKataBookImg;
export const SINONIM_HERO_IMAGE = sinonimSenangGembiraImg;
export const MINECRAFT_SKY_VILLAGE_BG = minecraftSkyVillageBgImg;
export const MINECRAFT_MEADOW_BG = minecraftMeadowHorizonBgImg;
export const MINECRAFT_LIBRARY_BG = minecraftLibraryRoomBgImg;

export const CARD_MC_SINONIM = cardMcSinonimImg;
export const CARD_MC_ANTONIM = cardMcAntonimImg;
export const CARD_MC_PERMAINAN = cardMcPermainanImg;
export const CARD_MC_KUIS = cardMcKuisImg;

export const GAME_REAL_ICE = gameRealIceCubesImg;
export const GAME_REAL_ELEPHANT = gameRealElephantMeadowImg;

export const SINONIM_EXAMPLES: SinonimExample[] = [
  {
    id: 'senang-gembira',
    wordA: 'Senang',
    wordB: 'Gembira',
    captionA: 'Anak tersenyum ceria saat bermain bersama teman.',
    captionB: 'Anak tertawa riang di taman bunga yang cerah.',
    sentence: 'Aisyah merasa senang dan gembira mendapat buku cerita baru.',
    illustrationKey: 'senang-gembira',
    imagePath: SINONIM_HERO_IMAGE,
  },
  {
    id: 'pintar-pandai',
    wordA: 'Pintar',
    wordB: 'Pandai',
    captionA: 'Cepat mengerti pelajaran saat membaca buku.',
    captionB: 'Cakap memecahkan soal berhitung di kelas.',
    sentence: 'Budi adalah siswa yang pintar dan pandai berhitung.',
    illustrationKey: 'pintar-pandai',
  },
  {
    id: 'indah-cantik',
    wordA: 'Indah',
    wordB: 'Cantik',
    captionA: 'Taman bunga berwarna-warni memanjakan mata.',
    captionB: 'Kupu-kupu bersayap elok hinggap di kelopak mawar.',
    sentence: 'Pemandangan kebun madrasah tampak indah dan cantik.',
    illustrationKey: 'indah-cantik',
  },
  {
    id: 'cepat-lekas',
    wordA: 'Cepat',
    wordB: 'Lekas',
    captionA: 'Kelinci berlari kencang menuju garis akhir.',
    captionB: 'Segera berangkat supaya tidak terlambat ke sekolah.',
    sentence: 'Ayo berjalan cepat agar kita lekas sampai di kelas!',
    illustrationKey: 'cepat-lekas',
  },
  {
    id: 'rajin-giat',
    wordA: 'Rajin',
    wordB: 'Giat',
    captionA: 'Rutin merawat tanaman dan merapikan meja belajar.',
    captionB: 'Bersemangat membaca buku setiap hari tanpa malas.',
    sentence: 'Siti rajin membantu ibu dan giat belajar setiap malam.',
    illustrationKey: 'rajin-giat',
  },
  {
    id: 'bahagia-sukacita',
    wordA: 'Bahagia',
    wordB: 'Sukacita',
    captionA: 'Hati terasa damai dan penuh senyuman hangat.',
    captionB: 'Merayakan keberhasilan dengan perasaan riang.',
    sentence: 'Keluarga kami menyambut hari raya dengan bahagia dan sukacita.',
    illustrationKey: 'bahagia-sukacita',
  },
  {
    id: 'melihat-memandang',
    wordA: 'Melihat',
    wordB: 'Memandang',
    captionA: 'Menggunakan mata untuk mengamati pelangi.',
    captionB: 'Menatap pemandangan alam yang menyejukkan.',
    sentence: 'Kami melihat dan memandang pelangi indah setelah hujan reda.',
    illustrationKey: 'melihat-memandang',
  },
  {
    id: 'besar-luas',
    wordA: 'Besar',
    wordB: 'Luas',
    captionA: 'Ukuran benda atau tubuh yang tidak kecil, misalnya bola besar.',
    captionB: 'Ukuran tempat atau ruangan yang lapang, misalnya halaman luas.',
    sentence: 'Lapangan madrasah sangat luas untuk bermain bola yang besar.',
    contextNote:
      'Catatan Konteks: "Besar" dan "Luas" bersinonim, tetapi pemakaiannya bergantung kalimat. "Besar" cocok untuk benda atau hewan (gajah besar), sedangkan "Luas" cocok untuk tempat atau ruangan (halaman luas).',
    illustrationKey: 'besar-luas',
  },
];

export const SINONIM_PRACTICE = [
  {
    id: 'sp-1',
    question: 'Kata yang memiliki arti sama dengan SENANG adalah ...',
    target: 'SENANG',
    options: ['Sedih', 'Gembira', 'Takut', 'Marah'],
    correctIndex: 1,
    feedback: 'Betul! Senang dan gembira sama-sama berarti hati yang ceria.',
  },
  {
    id: 'sp-2',
    question: 'Rani anak yang RAJIN belajar. Kata RAJIN sama artinya dengan ...',
    target: 'RAJIN',
    options: ['Giat', 'Malas', 'Lambat', 'Pendek'],
    correctIndex: 0,
    feedback: 'Hebat! Rajin bersinonim dengan giat, yaitu suka berusaha dan tidak malas.',
  },
  {
    id: 'sp-3',
    question: 'Ayo kita berangkat LEKAS agar tidak terlambat! Sinonim LEKAS adalah ...',
    target: 'LEKAS',
    options: ['Pelan', 'Lama', 'Cepat', 'Jauh'],
    correctIndex: 2,
    feedback: 'Tepat sekali! Lekas berarti cepat atau segera.',
  },
  {
    id: 'sp-4',
    question: 'Halaman sekolah itu sangat ... sehingga nyaman untuk upacara.',
    target: 'LUAS',
    options: ['Luas', 'Kecil', 'Sempit', 'Rendah'],
    correctIndex: 0,
    feedback: 'Mantap! Untuk ruangan atau halaman yang lapang, kata yang paling tepat adalah luas.',
  },
];

export const ANTONIM_EXAMPLES: AntonimExample[] = [
  {
    id: 'besar-kecil',
    wordA: 'Besar',
    wordB: 'Kecil',
    captionA: 'Gajah bertubuh besar',
    captionB: 'Semut bertubuh kecil',
    sentence: 'Gajah bertubuh besar, sedangkan semut bertubuh kecil.',
    illustrationKey: 'besar-kecil',
  },
  {
    id: 'tinggi-rendah',
    wordA: 'Tinggi',
    wordB: 'Rendah',
    captionA: 'Pohon kelapa menjulang tinggi',
    captionB: 'Semak bunga tumbuh rendah',
    sentence: 'Pohon kelapa itu tinggi, sedangkan semak bunganya rendah.',
    illustrationKey: 'tinggi-rendah',
  },
  {
    id: 'panjang-pendek',
    wordA: 'Panjang',
    wordB: 'Pendek',
    captionA: 'Penggaris kayu panjang',
    captionB: 'Pensil warna pendek',
    sentence: 'Penggaris merah itu panjang, sedangkan pensil biru itu pendek.',
    illustrationKey: 'panjang-pendek',
  },
  {
    id: 'panas-dingin',
    wordA: 'Panas',
    wordB: 'Dingin',
    captionA: 'Api unggun terasa panas',
    captionB: 'Es batu terasa dingin',
    sentence: 'Teh hangat terasa panas, sedangkan es sirup terasa dingin.',
    illustrationKey: 'panas-dingin',
  },
  {
    id: 'rajin-malas',
    wordA: 'Rajin',
    wordB: 'Malas',
    captionA: 'Tekun membaca setiap hari',
    captionB: 'Menunda tugas dan mengantuk',
    sentence: 'Siswa yang rajin selalu semangat, bukan malas mengerjakan tugas.',
    illustrationKey: 'rajin-malas',
  },
  {
    id: 'terang-gelap',
    wordA: 'Terang',
    wordB: 'Gelap',
    captionA: 'Lampu menyala terang benderang',
    captionB: 'Ruangan padam menjadi gelap',
    sentence: 'Saat lampu dinyalakan ruang belajar menjadi terang, bukan gelap.',
    illustrationKey: 'terang-gelap',
  },
  {
    id: 'cepat-lambat',
    wordA: 'Cepat',
    wordB: 'Lambat',
    captionA: 'Kelinci melompat cepat',
    captionB: 'Kura-kura berjalan lambat',
    sentence: 'Kelinci berlari cepat, sedangkan kura-kura berjalan lambat.',
    illustrationKey: 'cepat-lambat',
  },
  {
    id: 'bersih-kotor',
    wordA: 'Bersih',
    wordB: 'Kotor',
    captionA: 'Sepatu rapi dan bersih',
    captionB: 'Sepatu terkena lumpur kotor',
    sentence: 'Setelah dicuci, sepatu yang kotor kini menjadi bersih kembali.',
    illustrationKey: 'bersih-kotor',
  },
  {
    id: 'senang-sedih',
    wordA: 'Senang',
    wordB: 'Sedih',
    captionA: 'Wajah ceria tersenyum senang',
    captionB: 'Wajah murung merasa sedih',
    sentence: 'Jangan bersedih saat kalah bermain, tetaplah senang berlatih!',
    illustrationKey: 'senang-sedih',
  },
  {
    id: 'siang-malam',
    wordA: 'Siang',
    wordB: 'Malam',
    captionA: 'Matahari bersinar pada siang hari',
    captionB: 'Bulan dan bintang pada malam hari',
    sentence: 'Kita belajar di sekolah pada siang hari dan beristirahat pada malam hari.',
    illustrationKey: 'siang-malam',
  },
];

export const ANTONIM_PRACTICE = [
  {
    id: 'ap-1',
    prompt: 'Pilih pasangan lawan kata yang tepat untuk kata BESAR!',
    word: 'BESAR',
    options: ['Luas', 'Kecil', 'Tinggi', 'Berat'],
    correctIndex: 1,
    feedback: 'Benar! Lawan kata dari besar adalah kecil, seperti gajah dan semut.',
  },
  {
    id: 'ap-2',
    prompt: 'Pilih pasangan lawan kata yang tepat untuk kata PANAS!',
    word: 'PANAS',
    options: ['Hangat', 'Terang', 'Dingin', 'Cepat'],
    correctIndex: 2,
    feedback: 'Pintar! Panas berlawanan arti dengan dingin, seperti api dan es batu.',
  },
  {
    id: 'ap-3',
    prompt: 'Pilih pasangan lawan kata yang tepat untuk kata SIANG!',
    word: 'SIANG',
    options: ['Pagi', 'Sore', 'Terang', 'Malam'],
    correctIndex: 3,
    feedback: 'Tepat! Siang yang terang oleh matahari berlawanan dengan malam.',
  },
  {
    id: 'ap-4',
    prompt: 'Pilih pasangan lawan kata yang tepat untuk kata BERSIH!',
    word: 'BERSIH',
    options: ['Kotor', 'Wangi', 'Rapi', 'Indah'],
    correctIndex: 0,
    feedback: 'Hebat! Bersih adalah lawan kata dari kotor.',
  },
];

export interface MatchingRound {
  title: string;
  pairs: { id: string; left: string; right: string }[];
}

export const GAME_SINONIM_ROUNDS: MatchingRound[] = [
  {
    title: 'Babak 1 · Kata Sehari-hari',
    pairs: [
      { id: 's1', left: 'Senang', right: 'Gembira' },
      { id: 's2', left: 'Pintar', right: 'Pandai' },
      { id: 's3', left: 'Rajin', right: 'Giat' },
      { id: 's4', left: 'Indah', right: 'Cantik' },
    ],
  },
  {
    title: 'Babak 2 · Kata Lanjutan',
    pairs: [
      { id: 's5', left: 'Cepat', right: 'Lekas' },
      { id: 's6', left: 'Bahagia', right: 'Sukacita' },
      { id: 's7', left: 'Melihat', right: 'Memandang' },
      { id: 's8', left: 'Besar', right: 'Luas' },
    ],
  },
];

export const GAME_ANTONIM_ROUNDS: MatchingRound[] = [
  {
    title: 'Babak 1 · Lawan Kata Dasar',
    pairs: [
      { id: 'a1', left: 'Besar', right: 'Kecil' },
      { id: 'a2', left: 'Tinggi', right: 'Rendah' },
      { id: 'a3', left: 'Panas', right: 'Dingin' },
      { id: 'a4', left: 'Terang', right: 'Gelap' },
    ],
  },
  {
    title: 'Babak 2 · Lawan Kata Seru',
    pairs: [
      { id: 'a5', left: 'Siang', right: 'Malam' },
      { id: 'a6', left: 'Bersih', right: 'Kotor' },
      { id: 'a7', left: 'Cepat', right: 'Lambat' },
      { id: 'a8', left: 'Rajin', right: 'Malas' },
    ],
  },
];

export interface PictureGuessItem {
  id: string;
  visualType: 'ice' | 'elephant' | 'meadow-wide' | 'bright-sky' | 'clean-ice' | 'tall-mountain';
  badgeText: 'Antonim' | 'Sinonim';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const TEBAK_GAMBAR_ITEMS: PictureGuessItem[] = [
  {
    id: 'tg-1',
    visualType: 'ice',
    badgeText: 'Antonim',
    question: 'Amati foto es batu ini. Es batu terasa DINGIN. Lawan kata dari DINGIN adalah?',
    options: ['Sejuk', 'Panas', 'Beku', 'Basah'],
    correctIndex: 1,
    explanation: 'Es batu terasa dingin, sedangkan lawannya adalah panas seperti api unggun!',
  },
  {
    id: 'tg-2',
    visualType: 'elephant',
    badgeText: 'Antonim',
    question: 'Perhatikan foto gajah ini. Gajah bertubuh BESAR. Lawan kata dari BESAR adalah?',
    options: ['Luas', 'Kecil', 'Panjang', 'Berat'],
    correctIndex: 1,
    explanation: 'Hebat! Lawan kata besar adalah kecil, seperti semut dibanding gajah.',
  },
  {
    id: 'tg-3',
    visualType: 'meadow-wide',
    badgeText: 'Sinonim',
    question: 'Padang rumput pada foto tampak sangat LUAS. Kata yang bersinonim dengan LUAS adalah?',
    options: ['Sempit', 'Besar', 'Gelap', 'Pendek'],
    correctIndex: 1,
    explanation: 'Betul! Luas memiliki arti yang berdekatan atau bersinonim dengan besar (lapang).',
  },
  {
    id: 'tg-4',
    visualType: 'bright-sky',
    badgeText: 'Antonim',
    question: 'Langit siang pada foto ini tampak TERANG. Lawan kata dari TERANG adalah?',
    options: ['Cerah', 'Siang', 'Gelap', 'Panas'],
    correctIndex: 2,
    explanation: 'Benar! Lawan kata terang adalah gelap seperti suasana malam tanpa lampu.',
  },
  {
    id: 'tg-5',
    visualType: 'clean-ice',
    badgeText: 'Antonim',
    question: 'Es batu bening di atas meja terlihat BERSIH. Lawan kata dari BERSIH adalah?',
    options: ['Rapi', 'Kotor', 'Indah', 'Baru'],
    correctIndex: 1,
    explanation: 'Tepat sekali! Lawan kata bersih adalah kotor.',
  },
  {
    id: 'tg-6',
    visualType: 'tall-mountain',
    badgeText: 'Antonim',
    question: 'Pegunungan di kejauhan tampak menjulang TINGGI. Lawan kata dari TINGGI adalah?',
    options: ['Rendah', 'Jauh', 'Besar', 'Cepat'],
    correctIndex: 0,
    explanation: 'Pintar! Lawan kata tinggi adalah rendah, seperti semak bunga di tanah.',
  },
];

export interface DetektifKalimatItem {
  id: string;
  mode: 'Sinonim' | 'Antonim';
  clueSentence: string;
  highlightedWord: string;
  targetSentenceBefore: string;
  targetSentenceAfter: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DETEKTIF_KALIMAT_ITEMS: DetektifKalimatItem[] = [
  {
    id: 'dk-1',
    mode: 'Sinonim',
    clueSentence: 'Aisyah anak yang RAJIN membaca buku di perpustakaan.',
    highlightedWord: 'RAJIN',
    targetSentenceBefore: 'Temannya juga sangat',
    targetSentenceAfter: 'belajar setiap sore.',
    options: ['giat', 'malas', 'lambat', 'gelap'],
    correctIndex: 0,
    explanation: 'Sinonim dari rajin adalah giat, artinya sama-sama tekun dan bersemangat belajar.',
  },
  {
    id: 'dk-2',
    mode: 'Antonim',
    clueSentence: 'Di siang hari ruang kelas terlihat TERANG karena cahaya matahari.',
    highlightedWord: 'TERANG',
    targetSentenceBefore: 'Ketika listrik padam di malam hari, ruangan menjadi',
    targetSentenceAfter: '.',
    options: ['cerah', 'indah', 'gelap', 'luas'],
    correctIndex: 2,
    explanation: 'Antonim dari terang adalah gelap.',
  },
  {
    id: 'dk-3',
    mode: 'Sinonim',
    clueSentence: 'Rizky merasa SENANG karena mendapat nilai kuis yang bagus.',
    highlightedWord: 'SENANG',
    targetSentenceBefore: 'Ibu guru pun ikut merasa',
    targetSentenceAfter: 'melihat semangat Rizky.',
    options: ['sedih', 'gembira', 'kecil', 'dingin'],
    correctIndex: 1,
    explanation: 'Senang bersinonim dengan gembira, sama-sama berarti hati yang ceria.',
  },
  {
    id: 'dk-4',
    mode: 'Antonim',
    clueSentence: 'Kelinci berlari CEPAT menuju padang rumput hijau.',
    highlightedWord: 'CEPAT',
    targetSentenceBefore: 'Berbeda dengan kura-kura yang berjalan dengan',
    targetSentenceAfter: '.',
    options: ['lekas', 'tinggi', 'lambat', 'pandai'],
    correctIndex: 2,
    explanation: 'Lawan kata dari cepat adalah lambat.',
  },
  {
    id: 'dk-5',
    mode: 'Sinonim',
    clueSentence: 'Taman madrasah kami tertata sangat INDAH dengan banyak bunga.',
    highlightedWord: 'INDAH',
    targetSentenceBefore: 'Bunga mawar merah dan melati putih tampak',
    targetSentenceAfter: 'dipandang mata.',
    options: ['cantik', 'kotor', 'pendek', 'malas'],
    correctIndex: 0,
    explanation: 'Indah bersinonim dengan cantik atau elok dipandang.',
  },
  {
    id: 'dk-6',
    mode: 'Antonim',
    clueSentence: 'Air teh yang baru diseduh ibu terasa PANAS.',
    highlightedWord: 'PANAS',
    targetSentenceBefore: 'Setelah ditambah beberapa bongkah es batu, minumannya menjadi',
    targetSentenceAfter: '.',
    options: ['dingin', 'hangat', 'bersih', 'panjang'],
    correctIndex: 0,
    explanation: 'Lawan kata dari panas adalah dingin.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'sinonim',
    targetWord: 'SENANG',
    prompt: 'Sinonim dari kata SENANG adalah ...',
    options: ['Sedih', 'Gembira', 'Marah', 'Takut'],
    correctIndex: 1,
    explanation: 'Senang dan gembira sama-sama berarti perasaan hati yang ceria dan bahagia.',
  },
  {
    id: 2,
    category: 'antonim',
    targetWord: 'TINGGI',
    prompt: 'Antonim dari kata TINGGI adalah ...',
    options: ['Besar', 'Panjang', 'Rendah', 'Luas'],
    correctIndex: 2,
    explanation: 'Antonim berarti lawan kata. Lawan dari tinggi adalah rendah.',
  },
  {
    id: 3,
    category: 'sinonim',
    targetWord: 'PINTAR',
    prompt: 'Sinonim dari kata PINTAR adalah ...',
    options: ['Pandai', 'Malas', 'Bodoh', 'Lambat'],
    correctIndex: 0,
    explanation: 'Pintar bersinonim dengan pandai, yaitu cakap dan mudah memahami ilmu.',
  },
  {
    id: 4,
    category: 'antonim',
    targetWord: 'BERSIH',
    prompt: 'Antonim dari kata BERSIH adalah ...',
    options: ['Rapi', 'Wangi', 'Kotor', 'Indah'],
    correctIndex: 2,
    explanation: 'Lawan kata dari bersih adalah kotor, misalnya sepatu yang terkena lumpur.',
  },
  {
    id: 5,
    category: 'sinonim',
    targetWord: 'INDAH',
    prompt: 'Taman bunga di depan kelas tampak INDAH. Sinonim kata INDAH adalah ...',
    options: ['Cantik', 'Gelap', 'Kotor', 'Pendek'],
    correctIndex: 0,
    explanation: 'Indah memiliki arti sama dengan cantik atau elok dipandang mata.',
  },
  {
    id: 6,
    category: 'antonim',
    targetWord: 'PANAS',
    prompt: 'Antonim dari kata PANAS adalah ...',
    options: ['Terang', 'Dingin', 'Cepat', 'Hangat'],
    correctIndex: 1,
    explanation: 'Api terasa panas, sedangkan es batu terasa dingin. Jadi panas >< dingin.',
  },
  {
    id: 7,
    category: 'sinonim',
    targetWord: 'RAJIN',
    prompt: 'Ahmad adalah anak yang RAJIN membaca. Kata yang sama artinya dengan RAJIN adalah ...',
    options: ['Malas', 'Lambat', 'Giat', 'Sedih'],
    correctIndex: 2,
    explanation: 'Rajin dan giat sama-sama berarti tekun serta bersemangat mengerjakan sesuatu.',
  },
  {
    id: 8,
    category: 'antonim',
    targetWord: 'SIANG',
    prompt: 'Matahari terbit pada waktu SIANG. Lawan kata dari SIANG adalah ...',
    options: ['Malam', 'Pagi', 'Sore', 'Cerah'],
    correctIndex: 0,
    explanation: 'Siang hari terang oleh matahari, berlawanan dengan malam hari yang gelap.',
  },
  {
    id: 9,
    category: 'sinonim',
    targetWord: 'CEPAT',
    prompt: 'Sinonim dari kata CEPAT adalah ...',
    options: ['Lambat', 'Pelan', 'Lekas', 'Jauh'],
    correctIndex: 2,
    explanation: 'Cepat memiliki arti yang sama dengan lekas atau segera.',
  },
  {
    id: 10,
    category: 'antonim',
    targetWord: 'PANJANG',
    prompt: 'Penggaris Budi lebih PANJANG daripada pensilnya. Antonim kata PANJANG adalah ...',
    options: ['Lebar', 'Besar', 'Tinggi', 'Pendek'],
    correctIndex: 3,
    explanation: 'Lawan kata dari panjang adalah pendek.',
  },
];
