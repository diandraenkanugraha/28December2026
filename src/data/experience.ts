export type SceneId =
  | "gift"
  | "birthday"
  | "story"
  | "about-her"
  | "game"
  | "letter"
  | "finale";

export interface SceneMeta {
  id: SceneId;
  label: string;
  theme: "dark" | "light";
}

export const SCENES: SceneMeta[] = [
  { id: "gift", label: "Kado Untukmu", theme: "dark" },
  { id: "birthday", label: "Selamat Ulang Tahun", theme: "light" },
  { id: "story", label: "Our Little Story", theme: "light" },
  { id: "about-her", label: "How I Admire You", theme: "light" },
  { id: "game", label: "Tangkap Hati", theme: "dark" },
  { id: "letter", label: "Surat Untukmu", theme: "light" },
  { id: "finale", label: "Always You", theme: "dark" },
];

export const RECIPIENT = {
  fullName: "Arini Khansa Mufidah",
  firstName: "Arinn",
  petName: "my love",
  birthdayLabel: "28 Desember",
  storyMeta:
    "Dari pertama ketemu di pesantren kelas 2 aliyah sampai sekarang — dua tahun yang selalu bikin aku bersyukur bisa mengenalmu.",
  song: {
    title: "P.S. I LOVE YOU",
    artist: "Paul Partohap",
    src: "/assets/audio/ps-i-love-you.mp3",
  },
} as const;

export interface AdmireItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  message: string;
  orientation: "portrait" | "landscape";
  objectPosition: string;
}

/**
 * Section 04 — How I Admire You (My Girl Gallery).
 * Uses ONLY confirmed qualities from PRD.md & CONTENT.md — warm Indonesian + English.
 */
export const ADMIRE_ITEMS: AdmireItem[] = [
  {
    id: "admire-01",
    src: "/assets/photos/mygirl-01.jpg",
    alt: "Arini memakai hijab dan kardigan pink di toko buku",
    title: "Sekuat itu di balik lembutmu",
    message:
      "Di balik senyum dan wajah lembutmu, ada hati yang luar biasa kuat setiap kali kamu menghadapi hal sulit. Itu selalu bikin aku kagum dan bangga sama kamu.",
    orientation: "landscape",
    objectPosition: "50% 28%",
  },
  {
    id: "admire-02",
    src: "/assets/photos/mygirl-02.jpg",
    alt: "Potret Arini tersenyum dengan hijab lembut dan motif kupu-kupu",
    title: "Hangat & penuh kasih",
    message:
      "Cara kamu menyayangi dan bikin segala sesuatu terasa lebih lembut itu anugerah banget. Punya kamu di hidupku rasanya selalu kayak punya rumah.",
    orientation: "landscape",
    objectPosition: "50% 24%",
  },
  {
    id: "admire-03",
    src: "/assets/photos/mygirl-03.jpg",
    alt: "Potret candid Arini di kafe",
    title: "Perhatian ke hal-hal kecil",
    message:
      "Hal-hal kecil yang sering orang lain lewatkan, justru selalu kamu perhatikan dengan tulus. Aku suka banget betapa pedulinya hati kamu.",
    orientation: "portrait",
    objectPosition: "50% 22%",
  },
  {
    id: "admire-04",
    src: "/assets/photos/mygirl-04.jpg",
    alt: "Arini berpose ceria dengan hijab biru muda",
    title: "Dewasa & menenangkan",
    message:
      "Tenangmu, caramu berpikir, dan kedewasaanmu setiap menghadapi banyak hal selalu berhasil bikin hatiku ikut merasa aman — bahkan dari jauh.",
    orientation: "portrait",
    objectPosition: "50% 22%",
  },
  {
    id: "admire-05",
    src: "/assets/photos/mygirl-05.jpg",
    alt: "Potret manis Arini memakai hijab hitam",
    title: "Ceria, aktif, dan lucu",
    message:
      "Energi aktifmu, tawa kamu, dan selera humormu yang nggak pernah gagal bikin hari yang paling capek pun langsung berubah jadi terang lagi.",
    orientation: "portrait",
    objectPosition: "50% 22%",
  },
  {
    id: "admire-06",
    src: "/assets/photos/mygirl-06.jpg",
    alt: "Potret Arini dengan hijab pink lembut",
    title: "Semua hal yang kamu suka",
    message:
      "Warna pink, maraton drakor & film, jajan, belanja, sampai Draco Malfoy — aku suka banget setiap sisi kecil yang bikin kamu jadi Arinn yang aku cintai.",
    orientation: "landscape",
    objectPosition: "50% 30%",
  },
];

/**
 * Surat pribadi asli dari pengirim (dipertahankan persis sesuai teks yang diberikan).
 */
export const LETTER_CONTENT = {
  isPlaceholder: false,
  greeting: "Teruntuk kamu seseorang yang selalu mempunyai tempat khusus di hatiku.",
  paragraphs: [
    "Happy Birthday yaaaa my lovee 🎉🤍",
    "Selamat ulang tahunn ke 19 🎉, semogaa di tahun ini kamuu selalu dikelilingi oleh orang orang baik yg care sama kamu, kamu dimudahkan dalam segala urusannya, proses belajar, ngerjain segala tugasnya dan segalanyaa, sehingga kamuu dapat menjadi pribadi yg lebih baik lagii.",
    "Aku tau mungkin ini enggak seberapa untuk sebagai sebuah hadiah di hari spesial ini. Namun ini memang aku khususkan untuk kamuu manusia favoritku 🤍.",
    "Akuu jugaa mauu mintaa maaaf kalau selama ini blum bisa menjadi seseorang yg kamu butuhkan, im so sorry for that 🙏🏻. But i hope u will always be happy wherever and whenever u re.",
    "This is your day 🎉\nSemogaa bahagia selaluuu my beloved girl ❣️",
    "Doa terbaik untukmu manusia favoritku.\nI love you from deepest my heart 🤍",
  ],
  closing: "",
  signature: "- your biggest admirer",
};

export const VIDEO_ASSET = {
  src: "/assets/video/birthday-message.mp4",
  poster: "/assets/video/birthday-poster.jpg",
};
