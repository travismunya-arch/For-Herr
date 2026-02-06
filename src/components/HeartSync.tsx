import { useState, useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Heart } from "lucide-react";

interface HeartSyncProps {
  onUnlock: () => void;
}

export default function HeartSync({ onUnlock }: HeartSyncProps) {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const controls = useAnimation();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isHolding && !isComplete) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsComplete(true);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return 100;
          }
          return prev + 1; // Speed of fill
        });
      }, 30);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (!isComplete) {
        // Slowly drain if released
        const drainInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev <= 0) {
                    clearInterval(drainInterval);
                    return 0;
                }
                return prev - 2;
            });
        }, 20);
        return () => clearInterval(drainInterval);
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHolding, isComplete]);

  useEffect(() => {
    if (isComplete) {
      controls.start({
        scale: [1, 1.5, 10],
        opacity: [1, 1, 0],
        transition: { duration: 1.5, ease: "easeInOut" }
      }).then(onUnlock);
    }
  }, [isComplete, controls, onUnlock]);

  return (
    <div className="w-full max-w-lg mx-auto my-32 px-4 text-center relative">
      <h3 className="font-serif text-2xl text-[#5C2B2B] mb-8">
        One last check... are we synced?
      </h3>
      
      <p className="text-sm text-[#8B4513]/70 mb-12 font-medium uppercase tracking-widest">
        Hold the heart to sync our vibes
      </p>

      <div className="relative flex justify-center items-center h-40">
        {/* Background Ring */}
        <div className="absolute w-32 h-32 rounded-full border-4 border-[#F5E6E6]"></div>

        {/* Progress Ring */}
        <svg className="absolute w-32 h-32 rotate-[-90deg]" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="transparent"
            stroke="#FFB6C1"
            strokeWidth="8"
            strokeDasharray="289.02" // 2 * pi * 46
            strokeDashoffset={289.02 - (289.02 * progress) / 100}
            strokeLinecap="round"
            className="transition-all duration-100 ease-linear"
          />
        </svg>

        {/* The Button */}
        <motion.button
          className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-tr from-[#FFB6C1] to-[#FF69B4] flex items-center justify-center shadow-lg cursor-pointer outline-none"
          whileTap={{ scale: 0.9 }}
          animate={isHolding ? { scale: [1, 1.1, 1] } : { scale: 1 }}
          transition={isHolding ? { repeat: Infinity, duration: 0.8 } : {}}
          onMouseDown={() => setIsHolding(true)}
          onMouseUp={() => setIsHolding(false)}
          onMouseLeave={() => setIsHolding(false)}
          onTouchStart={() => setIsHolding(true)}
          onTouchEnd={() => setIsHolding(false)}
        >
          <motion.div animate={controls}>
             <Heart className={`w-10 h-10 text-white fill-white transition-all duration-300 ${isHolding ? "scale-110" : ""}`} />
          </motion.div>
        </motion.button>

        {/* Particles when holding */}
        {isHolding && !isComplete && (
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="absolute inset-0 pointer-events-none"
            >
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-2 h-2 bg-[#FF69B4] rounded-full"
                        initial={{ x: 0, y: 0, opacity: 1 }}
                        animate={{ 
                            x: (Math.random() - 0.5) * 150, 
                            y: (Math.random() - 0.5) * 150, 
                            opacity: 0 
                        }}
                        transition={{ duration: 1, repeat: Infinity, ease: "easeOut" }}
                    />
                ))}
            </motion.div>
        )}
      </div>

      <div className="h-8 mt-4">
        {isComplete ? (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-[#FF69B4] font-bold tracking-widest uppercase">
                Vibe Synced! Unlocking Gifts...
            </motion.p>
        ) : (
            <p className="text-xs text-[#D4A5A5] opacity-50">
                {progress > 0 ? `${progress}% Synced` : "Ready to connect"}
            </p>
        )}
      </div>
    </div>
  );
}
