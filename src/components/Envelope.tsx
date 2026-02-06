import { useState } from "react";
import { motion } from "framer-motion";
import waxSeal from "@/assets/wax_seal.png";

export default function Envelope() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-10">
      <h3 className="text-sm font-bold tracking-[0.2em] text-[#E5B5A6] mb-8 uppercase">
        Envelope Reveal
      </h3>

      <div className="relative perspective-1000 w-[300px] h-[200px] cursor-pointer group" onClick={() => setIsOpen(!isOpen)}>
        
        {/* The Letter inside */}
        <motion.div
          initial={{ y: 0, opacity: 0 }}
          animate={isOpen ? { y: -120, zIndex: 5, opacity: 1 } : { y: 0, zIndex: 0, opacity: 0 }}
          transition={{ delay: isOpen ? 0.3 : 0, duration: 0.5 }}
          className="absolute top-2 left-2 right-2 bottom-2 bg-white p-4 shadow-sm flex items-center justify-center text-center font-hand text-xl text-foreground rotate-1 border border-gray-100"
        >
          <p>You make my heart smile! 💖</p>
        </motion.div>

        {/* Envelope Back */}
        <div className="absolute inset-0 bg-[#F8F1F1] rounded-lg shadow-md border-2 border-[#E5DFDF]" />

        {/* Envelope Front (Bottom flap) - High z-index to cover letter base */}
        <div className="absolute bottom-0 w-full h-1/2 bg-[#FFF8F8] rounded-b-lg z-20 clip-path-polygon-[0_0,50%_40%,100%_0,100%_100%,0_100%]" style={{ clipPath: "polygon(0 0, 50% 40%, 100% 0, 100% 100%, 0 100%)" }} />

        {/* Envelope Flap (Top) */}
        <motion.div
          className="absolute top-0 w-full h-1/2 bg-[#F2E8E8] rounded-t-lg origin-top z-30 shadow-sm border-t border-[#E5DFDF]"
          initial={{ rotateX: 0 }}
          animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 30 }}
          transition={{ duration: 0.6 }}
          style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }}
        />
        
        {/* Seal Button (Visual only, on flap) */}
        <motion.div 
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
        >
            <div className="w-16 h-16">
                <img src={waxSeal} alt="Seal" className="w-full h-full object-contain drop-shadow-md" />
            </div>
        </motion.div>
      </div>

      {/* Control Buttons */}
      <div className="mt-24 flex gap-4 z-10">
        <button 
            onClick={() => setIsOpen(true)}
            disabled={isOpen}
            className={`px-6 py-2 rounded-full border border-primary/30 text-xs font-bold tracking-widest bg-white transition-colors uppercase ${isOpen ? 'opacity-50 cursor-not-allowed text-gray-400' : 'text-[#D4A5A5] hover:bg-primary/5'}`}
        >
            Open Me
        </button>
        <button 
            onClick={() => setIsOpen(false)}
            disabled={!isOpen}
            className={`px-6 py-2 rounded-full border border-primary/30 text-xs font-bold tracking-widest bg-[#FFB6C1] text-white transition-colors uppercase shadow-sm ${!isOpen ? 'opacity-50 cursor-not-allowed bg-gray-300 border-gray-300' : 'hover:bg-[#ffcfd6]'}`}
        >
            Wax Seal
        </button>
      </div>
    </div>
  );
}
