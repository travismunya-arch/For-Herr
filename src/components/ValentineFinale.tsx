import { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Stars } from "lucide-react";

export default function ValentineFinale() {
  
  // Confetti-like Hearts animation setup
  const particles = Array.from({ length: 50 });

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2C1818] overflow-hidden text-center p-8"
    >
      {/* Background Animated Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2C1818] via-[#5C2B2B] to-[#2C1818] opacity-80 z-0"></div>

      {/* Floating Particles/Hearts */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-[#FFB6C1]"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: window.innerHeight + 100, 
            opacity: 0,
            scale: 0.5
          }}
          animate={{ 
            y: -100, 
            opacity: [0, 1, 0],
            rotate: Math.random() * 360,
            scale: Math.random() * 1.5 + 0.5
          }}
          transition={{ 
            duration: Math.random() * 5 + 5, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
        >
          <Heart fill="currentColor" size={Math.random() * 20 + 10} />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10">
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="mb-8"
        >
            <div className="inline-block relative">
                 <Stars className="absolute -top-8 -right-8 w-12 h-12 text-[#FFD700] animate-pulse" />
                 <Stars className="absolute -bottom-4 -left-8 w-8 h-8 text-[#FFD700] animate-pulse delay-75" />
                 <h1 className="font-serif text-5xl md:text-7xl text-[#FFE4E1] drop-shadow-[0_0_15px_rgba(255,182,193,0.5)]">
                    Happy Valentine's Day
                 </h1>
            </div>
        </motion.div>

        <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xl md:text-2xl font-hand text-[#FFB6C1] max-w-2xl mx-auto leading-relaxed"
        >
            "You are my favorite notification, my reason to smile, and the best part of my every day."
        </motion.p>

        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.5, type: "spring", stiffness: 200 }}
            className="mt-16"
        >
            <div className="bg-white/10 backdrop-blur-md border border-[#FFB6C1]/30 p-8 rounded-full inline-block shadow-[0_0_50px_rgba(255,105,180,0.3)]">
                <Heart className="w-24 h-24 text-[#FF69B4] fill-[#FF69B4] animate-heartbeat" />
            </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 4, duration: 2 }}
            className="mt-12 text-[#D4A5A5] text-xs tracking-[0.3em] uppercase"
        >
            T ❤️ L • Forever & Always
        </motion.div>
      </div>
    </motion.div>
  );
}
