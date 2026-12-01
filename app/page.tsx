import FloatingEffects from "@/components/FloatingEffects";
import Navbar from "@/components/Navbar";
import BirthdayHero from "@/components/BirthdayHero";
import Countdown from "@/components/Countdown";
import BrotherMessage from "@/components/BrotherMessage";
import PhotoShowcase from "@/components/PhotoShowcase";
import MemoryGallery from "@/components/MemoryGallery";
import ReasonsGrid from "@/components/ReasonsGrid";
import LevelSeventeen from "@/components/LevelSeventeen";
import BirthdayWishes from "@/components/BirthdayWishes";
import FinalSurprise from "@/components/FinalSurprise";
import MusicPlayer from "@/components/MusicPlayer";
import BackToTop from "@/components/BackToTop";
import {
  BROTHERS_TOGETHER_PHOTOS,
  CHILDHOOD_PHOTOS,
  BIRTHDAY_MOMENTS_PHOTOS,
} from "@/data/memories";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <FloatingEffects />
      <Navbar />

      <main className="relative z-10">
        <BirthdayHero />
        <Countdown />
        <BrotherMessage />

        <PhotoShowcase
          id="brother-and-me"
          badge="Brother & Me"
          title="Always Side By Side"
          subtitle="Our favorite frames together."
          photos={BROTHERS_TOGETHER_PHOTOS}
          accentClass="border-purple-400/30 bg-purple-500/10 text-purple-200"
        />

        <PhotoShowcase
          id="childhood"
          badge="Throwback"
          title="Childhood Memories"
          subtitle="From tiny footsteps to 17 years."
          photos={CHILDHOOD_PHOTOS}
          accentClass="border-amber-400/30 bg-amber-400/10 text-amber-200"
        />

        <MemoryGallery />

        <PhotoShowcase
          id="birthday-moments"
          badge="Celebrations"
          title="Birthday Moments"
          subtitle="Every candle, every wish, every year."
          photos={BIRTHDAY_MOMENTS_PHOTOS}
          accentClass="border-pink-400/30 bg-pink-500/10 text-pink-200"
        />

        <ReasonsGrid />
        <LevelSeventeen />
        <BirthdayWishes />
        <FinalSurprise />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs sm:text-sm text-slate-500 px-4">
        Made with ❤️ for your 17th Birthday.
      </footer>

      <MusicPlayer />
      <BackToTop />
    </div>
  );
}
