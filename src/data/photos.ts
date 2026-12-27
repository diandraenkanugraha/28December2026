export interface StoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  orientation: "portrait" | "landscape";
  objectPosition?: string;
}

/**
 * Urutan sesuai permintaan user:
 * 1-3: us (9), us (10), us (11)
 * 4: ourfinger
 * 5-10: foto kebersamaan pilihan lainnya
 */
export const STORY_PHOTOS: StoryPhoto[] = [
  {
    id: "story-01",
    src: "/assets/photos/story-01.jpg",
    alt: "Photobooth kita berdua dengan tirai hijau",
    orientation: "portrait",
    objectPosition: "50% 35%",
  },
  {
    id: "story-02",
    src: "/assets/photos/story-02.jpg",
    alt: "Momen candid kita berdua dengan bunga",
    orientation: "landscape",
    objectPosition: "50% 42%",
  },
  {
    id: "story-03",
    src: "/assets/photos/story-03.jpg",
    alt: "Selfie ceria kita berdua di bioskop dengan baju senada marun",
    orientation: "landscape",
    objectPosition: "50% 32%",
  },
  {
    id: "story-04",
    src: "/assets/photos/story-04.jpg",
    alt: "Foto jari dan tangan kita berdua yang manis",
    orientation: "portrait",
    objectPosition: "50% 50%",
  },
  {
    id: "story-05",
    src: "/assets/photos/story-05.jpg",
    alt: "Kita berdua duduk santai di luar ruangan",
    orientation: "portrait",
    objectPosition: "50% 30%",
  },
  {
    id: "story-06",
    src: "/assets/photos/story-06.jpg",
    alt: "Senyum kita berdua saat jalan bareng",
    orientation: "portrait",
    objectPosition: "50% 30%",
  },
  {
    id: "story-07",
    src: "/assets/photos/story-07.jpg",
    alt: "Potret dekat kita berdua tersenyum hangat",
    orientation: "portrait",
    objectPosition: "50% 28%",
  },
  {
    id: "story-08",
    src: "/assets/photos/story-08.jpg",
    alt: "Sepatu kita berdua berdampingan di rumput hijau",
    orientation: "portrait",
    objectPosition: "50% 58%",
  },
  {
    id: "story-09",
    src: "/assets/photos/story-09.jpg",
    alt: "Kita berdua memakai baju biru pastel senada",
    orientation: "portrait",
    objectPosition: "50% 22%",
  },
  {
    id: "story-10",
    src: "/assets/photos/story-10.jpg",
    alt: "Kita berdua memakai baju marun senada di bawah lampu hangat",
    orientation: "landscape",
    objectPosition: "50% 35%",
  },
];
