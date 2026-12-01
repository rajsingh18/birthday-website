/**
 * Central Birthday & Photo Configuration
 * ---------------------------------------
 * 1. Update `BIRTHDAY_CONFIG.targetDateISO` and `timezoneLabel` if needed.
 * 2. All 19 photographs from `public/images/` are mapped below with matching captions.
 * 3. Drop an optional MP3 file at `public/music/birthday-theme.mp3` for background music.
 */

export const BIRTHDAY_CONFIG = {
  age: 17,
  targetDateISO: "2026-12-02T00:00:00+05:30",
  timezoneLabel: "IST (UTC+05:30)",
  musicPath: "/images/audio.mp3",
  musicTitle: "Happy 17th — Birthday Theme",
};

export const HERO_PHOTO = {
  id: "hero",
  src: "/images/image_10.png",
  alt: "Rishi standing in a light-blue shirt and black jeans",
  caption: "Stepping into 17 with quiet confidence.",
  placeholderLabel: "Hero Portrait",
  aspect: "aspect-[3/4]",
};

export const FINAL_SURPRISE_PHOTOS = [
  {
    id: "final-surprise-1",
    src: "/images/image_2.png",
    alt: "Family portrait from our early days together",
    caption: "Our very first family chapter — where it all began.",
    placeholderLabel: "Final Surprise",
    aspect: "aspect-[4/3]",
  },
];

export const BROTHERS_TOGETHER_PHOTOS = [
  {
    id: "brothers-1",
    src: "/images/image_1.png",
    alt: "Both brothers sitting together in the car in red shirts",
    caption: "Road trip buddies — always side by side.",
    placeholderLabel: "Brother & Me #1",
    aspect: "aspect-square",
  },
  {
    id: "brothers-2",
    src: "/images/image_15.jpeg",
    alt: "Elder brother holding little Rishi by the waterfront",
    caption: "Holding you close since day one.",
    placeholderLabel: "Brother & Me #2",
    aspect: "aspect-[4/3]",
  },
  {
    id: "brothers-3",
    src: "/images/image_17.png",
    alt: "Black-and-white childhood close-up of both brothers",
    caption: "Two brothers, one inseparable bond.",
    placeholderLabel: "Brother & Me #3",
    aspect: "aspect-[4/3]",
  },
];

export const CHILDHOOD_PHOTOS = [
  {
    id: "childhood-1",
    src: "/images/image_18.png",
    alt: "Elder brother smiling beside toddler Rishi by the window",
    caption: "Window-side playtime and brotherly smiles.",
    placeholderLabel: "Childhood #1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "childhood-2",
    src: "/images/image_3.png",
    alt: "Young Rishi sitting on a car hood with green hills behind him",
    caption: "King of the road with the green hills behind him.",
    placeholderLabel: "Childhood #2",
    aspect: "aspect-[3/4]",
  },
  {
    id: "childhood-3",
    src: "/images/image_16.png",
    alt: "Toddler Rishi in a blue striped tee full of energy",
    caption: "Pure childhood energy that never slowed down.",
    placeholderLabel: "Childhood #3",
    aspect: "aspect-square",
  },
];

export const BIRTHDAY_MOMENTS_PHOTOS = [
  {
    id: "birthday-1",
    src: "/images/image_12.png",
    alt: "Young Rishi standing in front of gold Happy Birthday Rishi balloons",
    caption: "Birthday balloons, big smiles, and your name in gold.",
    placeholderLabel: "Birthday Moment #1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "birthday-2",
    src: "/images/image_19.png",
    alt: "Little Rishi in blue sneakers with friends under birthday balloons",
    caption: "Tiny sneakers, birthday balloons, and a room full of friends.",
    placeholderLabel: "Birthday Moment #2",
    aspect: "aspect-[3/4]",
  },
  {
    id: "birthday-3",
    src: "/images/image_4.png",
    alt: "Family gathered in the living room for a celebration",
    caption: "Home, family, and warm celebration memories.",
    placeholderLabel: "Birthday Moment #3",
    aspect: "aspect-[4/3]",
  },
];

// 15 memory slots showcasing the full collection with matching captions
export const GALLERY_MEMORIES = [
  {
    id: "memory-1",
    src: "/images/image_5.png",
    alt: "Rishi smiling in a light-blue kurta",
    caption: "Looking sharp and confident in blue.",
    placeholderLabel: "Memory #1",
    orientation: "square",
  },
  {
    id: "memory-2",
    src: "/images/image_6.png",
    alt: "Rishi in a lab coat doing a chemistry experiment",
    caption: "Focused mode in the school science lab.",
    placeholderLabel: "Memory #2",
    orientation: "landscape",
  },
  {
    id: "memory-3",
    src: "/images/image_7.png",
    alt: "Rishi standing on a tree-lined park pathway",
    caption: "Evening strolls and easygoing vibes.",
    placeholderLabel: "Memory #3",
    orientation: "portrait",
  },
  {
    id: "memory-4",
    src: "/images/image_8.png",
    alt: "Rishi smiling outdoors in front of illuminated palm trees",
    caption: "Warm smile under the evening lights.",
    placeholderLabel: "Memory #4",
    orientation: "portrait",
  },
  {
    id: "memory-5",
    src: "/images/image_9.png",
    alt: "Rishi in a navy shirt at home with cricket on TV",
    caption: "Match day at home, always keeping it cool.",
    placeholderLabel: "Memory #5",
    orientation: "portrait",
  },
  {
    id: "memory-6",
    src: "/images/image_11.png",
    alt: "Rishi in a white polo under blue ceiling lights at home",
    caption: "Chill evenings at home, ready for what's next.",
    placeholderLabel: "Memory #6",
    orientation: "portrait",
  },
  {
    id: "memory-7",
    src: "/images/image_13.jpeg",
    alt: "Childhood album photo of little Rishi standing by the coffee table",
    caption: "Little explorer with the brightest eyes.",
    placeholderLabel: "Memory #7",
    orientation: "landscape",
  },
  {
    id: "memory-8",
    src: "/images/image_14.png",
    alt: "Rishi seated at a restaurant table next to a pink flower vase",
    caption: "Dinner out and a calm, happy smile.",
    placeholderLabel: "Memory #8",
    orientation: "portrait",
  },
  {
    id: "memory-9",
    src: "/images/image_1.png",
    alt: "Both brothers in red shirts sitting together in the car",
    caption: "Matching shirts and backseat stories.",
    placeholderLabel: "Memory #9",
    orientation: "square",
  },
  {
    id: "memory-10",
    src: "/images/image_3.png",
    alt: "Young Rishi on a car hood with green hills behind him",
    caption: "Fresh mountain air and a fearless smile.",
    placeholderLabel: "Memory #10",
    orientation: "portrait",
  },
  {
    id: "memory-11",
    src: "/images/image_12.png",
    alt: "Young Rishi standing in front of gold Happy Birthday Rishi balloons",
    caption: "Golden balloons for a golden birthday boy.",
    placeholderLabel: "Memory #11",
    orientation: "landscape",
  },
  {
    id: "memory-12",
    src: "/images/image_15.jpeg",
    alt: "Elder brother carrying toddler Rishi by the water",
    caption: "Always had your back, right from the start.",
    placeholderLabel: "Memory #12",
    orientation: "landscape",
  },
  {
    id: "memory-13",
    src: "/images/image_16.png",
    alt: "Toddler Rishi in a blue striped shirt",
    caption: "Unstoppable energy even back then.",
    placeholderLabel: "Memory #13",
    orientation: "square",
  },
  {
    id: "memory-14",
    src: "/images/image_17.png",
    alt: "Black-and-white childhood photo of both brothers",
    caption: "Classic throwback — two partners in crime.",
    placeholderLabel: "Memory #14",
    orientation: "landscape",
  },
  {
    id: "memory-15",
    src: "/images/image_18.png",
    alt: "Elder brother and toddler Rishi by the window",
    caption: "Simple afternoons that became lifelong memories.",
    placeholderLabel: "Memory #15",
    orientation: "landscape",
  },
  {
    id: "memory-16",
    src: "/images/image_20.png",
    alt: "Little Rishi sitting on a cozy white rug in a black shirt",
    caption: "Cozy childhood afternoons and curious eyes.",
    placeholderLabel: "Memory #16",
    orientation: "square",
  },
];
