import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Envelope from "@/components/Envelope";
import LoveMeter from "@/components/LoveMeter";
import Coupons from "@/components/Coupons";
import MenuAndNotes from "@/components/MenuAndNotes";
import LoveNote from "@/components/LoveNote";
import Polaroids from "@/components/Polaroids";
import Reasons from "@/components/Reasons";
import IntroSlide from "@/components/IntroSlide";
import Gifts from "@/components/Gifts";
import Journey from "@/components/Journey";
import HeartSync from "@/components/HeartSync";
import ValentineFinale from "@/components/ValentineFinale";
import { Button } from "@/components/ui/button";

// Assets
import doodleSwirls from "@/assets/doodle_swirls.png";
import doodleLeaves from "@/assets/doodle_leaves.png";
import flowerPetal from "@/assets/flower_petal.png";
import bgMusic from "@/assets/background_music.mp3";

type ViewState = "intro" | "main" | "interlude" | "gifts" | "finale";

export default function Home() {
  const [view, setView] = useState<ViewState>("intro");
  const audioRef = useRef<HTMLAudioElement>(null);

  // Play music when user clicks Yes
  const handleStart = () => {
    setView("main");
    if (audioRef.current) {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(e => console.log("Audio autoplay failed", e));
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF0F5] relative overflow-hidden font-sans selection:bg-[#FFB6C1]/30">
      
      {/* Background Music */}
      <audio ref={audioRef} src={bgMusic} loop />

      {/* Global Background Decorations (Visible in Main, Interlude, and Gifts views) */}
      {(view === "main" || view === "interlude" || view === "gifts") && (
          <div className="fixed inset-0 pointer-events-none z-0">
             <img src={doodleSwirls} className="absolute -top-20 -left-20 w-64 h-64 opacity-20 rotate-12" alt="" />
             <img src={doodleLeaves} className="absolute top-10 -right-10 w-48 h-48 opacity-20 -rotate-12" alt="" />
             <img src={flowerPetal} className="absolute top-1/4 left-10 w-8 h-8 opacity-40 animate-float" style={{ animationDuration: "8s" }} alt="" />
             <img src={flowerPetal} className="absolute top-1/3 right-20 w-6 h-6 opacity-30 animate-float" style={{ animationDuration: "12s", animationDelay: "2s" }} alt="" />
             <img src={flowerPetal} className="absolute bottom-1/4 left-1/3 w-10 h-10 opacity-20 animate-float" style={{ animationDuration: "10s", animationDelay: "1s" }} alt="" />
          </div>
      )}

      <AnimatePresence mode="wait">
        
        {/* VIEW: INTRO */}
        {view === "intro" && (
            <IntroSlide key="intro" onYes={handleStart} />
        )}

        {/* VIEW: MAIN CONTENT */}
        {view === "main" && (
            <motion.div 
                key="main"
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-7xl mx-auto py-16 px-4 md:px-8"
            >
                {/* Recipient View Badge */}
                <div className="absolute top-4 right-4 md:right-8">
                    <span className="bg-white/80 backdrop-blur border border-primary/20 text-[10px] font-bold tracking-widest text-primary px-3 py-1 rounded-full uppercase shadow-sm">
                        Recipient View
                    </span>
                </div>

                <div className="mt-8 text-center text-[#D4A5A5] text-xs font-bold tracking-widest uppercase opacity-50 mb-8">
                    Scroll Down 👇
                </div>

                {/* Section 1: Envelope */}
                <section className="mb-20">
                    <Envelope />
                </section>

                {/* Section 2: Love Meter & Coupons */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
                    <div className="lg:col-span-5">
                        <LoveMeter />
                    </div>
                    <div className="lg:col-span-7">
                        <Coupons />
                    </div>
                </section>

                {/* Divider */}
                <div className="flex justify-center my-12 opacity-50">
                    <div className="w-2 h-2 bg-[#D4A5A5] rounded-full mx-1"></div>
                    <div className="w-24 h-[1px] bg-[#D4A5A5] self-center"></div>
                    <div className="w-2 h-2 bg-[#D4A5A5] rounded-full mx-1"></div>
                </div>

                {/* Section 3: Menu & Notes */}
                <section className="mb-20">
                    <MenuAndNotes />
                </section>

                {/* Section 4: Love Notes */}
                <section className="mb-20">
                    <LoveNote />
                </section>

                {/* Section 5: Polaroids */}
                <section className="mb-20">
                    <Polaroids />
                </section>

                {/* NEW Section: Journey */}
                <section className="mb-20">
                    <Journey />
                </section>

                {/* Section 6: Reasons */}
                <section className="mb-20">
                    <Reasons />
                </section>

                {/* LINK TO INTERLUDE */}
                <section className="text-center mb-32">
                    <Button 
                        onClick={() => setView("interlude")}
                        className="bg-gradient-to-r from-[#FFB6C1] to-[#FF69B4] text-white px-10 py-8 rounded-full text-lg font-serif tracking-widest hover:scale-105 transition-transform shadow-xl animate-pulse"
                    >
                        🎁 Choose Your Gift
                    </Button>
                </section>

                <footer className="text-center text-[#D4A5A5] text-xs font-bold tracking-widest uppercase pb-8 opacity-50">
                    Made with ❤️ for my Valentine
                </footer>
            </motion.div>
        )}

        {/* VIEW: INTERLUDE (HeartSync) */}
        {view === "interlude" && (
            <motion.div
                key="interlude"
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full min-h-screen flex items-center justify-center"
            >
                <div className="absolute top-4 left-4">
                     <Button onClick={() => setView("main")} variant="ghost" className="text-[#5C2B2B] hover:bg-white/50">Back</Button>
                </div>
                <HeartSync onUnlock={() => setTimeout(() => setView("gifts"), 1000)} />
            </motion.div>
        )}

        {/* VIEW: GIFTS */}
        {view === "gifts" && (
            <motion.div
                key="gifts"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full min-h-screen"
            >
                <Gifts 
                    onBack={() => setView("main")} 
                    onGiftSelected={(giftId) => {}}
                    onComplete={() => setView("finale")}
                />

                <footer className="absolute bottom-4 left-0 right-0 text-center text-[#5C2B2B] text-xs font-bold tracking-widest uppercase opacity-70 pointer-events-none">
                    T Made With ❤️ For His Valentine L
                </footer>
            </motion.div>
        )}

        {/* VIEW: FINALE */}
        {view === "finale" && (
            <ValentineFinale key="finale" />
        )}

      </AnimatePresence>
    </div>
  );
}
