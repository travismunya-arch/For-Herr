import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Gift, Music, Heart, ArrowLeft, Download, Loader2 } from "lucide-react";

// Assets
import bouquetImg from "@/assets/bouquet.png";
import petalsImg from "@/assets/falling_petals.png";
import roseHeadImg from "@/assets/falling_roses.png";
import weddingBg from "@/assets/wedding_aisle_refined.jpg";
import audioFile from "@/assets/background_music.mp3"; 

interface GiftsProps {
  onBack: () => void;
  onGiftSelected: (gift: string) => void;
  onComplete: () => void;
}

export default function Gifts({ onBack, onGiftSelected, onComplete }: GiftsProps) {
  const [selectedGift, setSelectedGift] = useState<string | null>(null);
  const [redirectProgress, setRedirectProgress] = useState(0);

  const gifts = [
    { id: "flowers", label: "Gift 1", icon: Gift },
    { id: "song", label: "Gift 2", icon: Music },
    { id: "encouragement", label: "Gift 3", icon: Heart },
  ];

  // Handle gift selection
  const handleSelect = (id: string) => {
    setSelectedGift(id);
    onGiftSelected(id); // Inform parent to update footer text
  };

  // Auto-redirect effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (selectedGift) {
      // Start progress timer (e.g., 8 seconds)
      const duration = 8000;
      const step = 100;
      
      interval = setInterval(() => {
        setRedirectProgress((prev) => {
          const next = prev + (step / duration) * 100;
          if (next >= 100) {
            clearInterval(interval);
            onComplete(); // Trigger redirect
            return 100;
          }
          return next;
        });
      }, step);
    } else {
        setRedirectProgress(0);
    }
    return () => clearInterval(interval);
  }, [selectedGift, onComplete]);

  return (
    <div className="min-h-screen bg-[#FFF0F5] relative overflow-hidden flex flex-col">
      <div className="p-4 z-50 flex justify-between items-center">
        <Button onClick={selectedGift ? () => setSelectedGift(null) : onBack} variant="ghost" className="text-[#5C2B2B] hover:bg-white/50">
           <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        
        {/* Redirect Progress Indicator */}
        {selectedGift && (
            <div className="flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">
                <Loader2 className="w-3 h-3 animate-spin text-[#FF69B4]" />
                <span className="text-[10px] uppercase font-bold text-[#5C2B2B]">Redirecting...</span>
                <div className="w-16 h-1 bg-white rounded-full overflow-hidden">
                    <motion.div 
                        className="h-full bg-[#FF69B4]"
                        style={{ width: `${redirectProgress}%` }}
                    />
                </div>
            </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!selectedGift ? (
          /* Selection Screen */
          <motion.div 
            key="selection"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-4 text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-[#5C2B2B] mb-12">Choose a Gift</h2>
            <div className="flex flex-wrap gap-8 justify-center">
                {gifts.map((g) => (
                    <motion.div key={g.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                            onClick={() => handleSelect(g.id)}
                            className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-white shadow-lg border-2 border-[#F5E6E6] flex flex-col items-center justify-center gap-3 hover:border-[#FFB6C1] hover:bg-[#FFF5F5] transition-all"
                        >
                            <g.icon className="h-8 w-8 md:h-10 md:w-10 text-[#D4A5A5]" />
                            <span className="text-[#5C2B2B] font-serif text-lg">{g.label}</span>
                        </Button>
                    </motion.div>
                ))}
            </div>
          </motion.div>
        ) : (
          /* Reveal Screens */
          <motion.div 
            key="reveal"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 relative w-full h-full flex flex-col"
          >
            
            {/* Gift 1: Flowers */}
            {selectedGift === "flowers" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF0F5] via-[#FFE4E1] to-[#FFD1DC] overflow-hidden">
                    {/* Falling Petals & Roses Animation */}
                    <div className="absolute inset-0 pointer-events-none">
                        {/* Petals */}
                        {[...Array(15)].map((_, i) => (
                            <motion.img 
                                key={`petal-${i}`}
                                src={petalsImg} 
                                className="absolute w-8 h-8 md:w-12 md:h-12 opacity-60"
                                initial={{ top: -50, left: `${Math.random() * 100}%`, rotate: 0 }}
                                animate={{ top: "110%", rotate: 360, x: Math.sin(i) * 50 }}
                                transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }}
                            />
                        ))}
                        {/* Full Roses */}
                        {[...Array(8)].map((_, i) => (
                            <motion.img 
                                key={`rose-${i}`}
                                src={roseHeadImg} 
                                className="absolute w-10 h-10 md:w-16 md:h-16 opacity-80"
                                initial={{ top: -80, left: `${Math.random() * 100}%`, rotate: Math.random() * 360 }}
                                animate={{ top: "110%", rotate: Math.random() * 360 + 360, x: Math.cos(i) * 30 }}
                                transition={{ duration: 7 + Math.random() * 6, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }}
                            />
                        ))}
                    </div>

                    <h2 className="font-serif text-4xl md:text-6xl text-[#5C2B2B] mb-8 z-10 drop-shadow-sm text-center px-4 w-full leading-normal py-2">Here is your gift</h2>
                    
                    <motion.div 
                        initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} 
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="relative z-10 p-8"
                    >
                        <img src={bouquetImg} alt="Bouquet" className="w-[280px] md:w-[450px] drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
                    </motion.div>
                </div>
            )}

            {/* Gift 2: Song */}
            {selectedGift === "song" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                    {/* Background Image */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center z-0 scale-105 animate-pulse-slow" 
                        style={{ backgroundImage: `url(${weddingBg})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/60 backdrop-blur-[1px] z-0" />

                    <div className="relative z-10 text-center p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl max-w-lg mx-4">
                        <h2 className="font-serif text-2xl md:text-3xl text-white mb-2 tracking-wide drop-shadow-md">
                            Our Wedding Song As Promised
                        </h2>
                        <div className="w-16 h-1 bg-white/50 mx-auto rounded-full mb-8"></div>

                        <Music className="w-16 h-16 text-white mx-auto mb-6 opacity-90 animate-bounce-slow" />
                        <h3 className="font-serif text-3xl md:text-5xl text-white mb-2">A Thousand Years</h3>
                        <p className="text-white/80 font-sans mb-8 text-lg">James Arthur</p>
                        
                        <div className="flex flex-col gap-4 items-center">
                            {/* Visualizer Bars */}
                            <div className="flex gap-1.5 h-16 items-end mb-6">
                                {[...Array(8)].map((_, i) => (
                                    <motion.div 
                                        key={i} 
                                        className="w-2.5 bg-white/90 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                                        animate={{ height: [15, 60, 20, 45, 15] }}
                                        transition={{ duration: 1 + Math.random(), repeat: Infinity, repeatType: "reverse", delay: i * 0.1, ease: "easeInOut" }}
                                    />
                                ))}
                            </div>

                            <a href={audioFile} download="A_Thousand_Years_James_Arthur.mp3">
                                <Button className="bg-white text-[#5C2B2B] hover:bg-white/90 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                                    <Download className="mr-2 h-5 w-5" /> Download Song
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {/* Gift 3: Encouragement */}
            {selectedGift === "encouragement" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFF5EE] p-4 text-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl bg-white p-8 md:p-16 rounded-[3rem] shadow-xl border-4 border-[#FFE4E1] relative mx-4"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-6xl drop-shadow-md filter hue-rotate-15">👑</span>
                        
                        <h2 className="font-serif text-3xl md:text-4xl text-[#5C2B2B] mb-8 mt-4">To An Amazing Person</h2>
                        
                        <p className="font-hand text-2xl md:text-4xl leading-relaxed text-[#8B4513]">
                            "You are absolutely amazing, capable, and resilient. No matter what comes your way, I believe in you completely. You're going to make it big in life, just watch!"
                        </p>

                        <div className="mt-10 flex justify-center gap-4">
                             <Heart className="w-8 h-8 text-[#FFB6C1] fill-[#FFB6C1] animate-pulse" />
                             <Heart className="w-10 h-10 text-[#FF69B4] fill-[#FF69B4] animate-pulse delay-100" />
                             <Heart className="w-8 h-8 text-[#FFB6C1] fill-[#FFB6C1] animate-pulse delay-200" />
                        </div>
                    </motion.div>
                </div>
            )}

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
