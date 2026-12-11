
import React from "react";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#090909] text-white flex items-center justify-center px-5 py-16">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?q=85&w=2000"
          alt="Luxury wedding photography"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/95" />
      </div>

      {/* Ambient lights */}
      <div className="absolute top-[-150px] left-[-100px] w-96 h-96 bg-[#c9a66b]/10 blur-[130px] rounded-full" />
      <div className="absolute bottom-[-150px] right-[-100px] w-96 h-96 bg-[#c9a66b]/10 blur-[130px] rounded-full" />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 max-w-4xl w-full text-center"
      >
        {/* Logo / Brand */}
        <motion.div
          initial={{ opacity: 0, letterSpacing: "8px" }}
          animate={{ opacity: 1, letterSpacing: "3px" }}
          transition={{ duration: 1.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-serif tracking-[3px]">
            THE WEDDING <span className="text-[#d9b77e]">STARS</span>
          </h2>

          <p className="text-[9px] md:text-[10px] tracking-[5px] text-[#c9a66b] mt-3 uppercase">
            Photography & Cinematography
          </p>
        </motion.div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-12 bg-[#c9a66b]/60" />
          <div className="h-px w-12 bg-[#c9a66b]/60" />
        </div>

        {/* Heading */}
        <p className="text-[#d9b77e] uppercase tracking-[5px] text-xs md:text-sm mb-6">
          Something Beautiful Is Coming
        </p>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-tight">
          Every Love Story
          <br />
          <span className="italic text-[#d9b77e]">
            Deserves a Star.
          </span>
        </h1>

        <p className="max-w-xl mx-auto text-gray-300/80 text-sm md:text-base leading-8 mt-8 font-light">
          We are crafting something extraordinary to celebrate your
          most beautiful moments. A new destination for timeless wedding
          photography and cinematic storytelling is arriving soon.
        </p>

        {/* Construction Status */}
        <div className="mt-12 inline-flex items-center gap-3 border border-[#c9a66b]/40 px-7 py-4 bg-black/30">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d9b77e] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d9b77e]" />
          </span>
          <span className="text-xs tracking-[3px] uppercase text-[#e2c79e]">
            Website Under Construction
          </span>
        </div>

        {/* Bottom message */}
        <div className="mt-16">
          <div className="flex items-center justify-center gap-2 text-[#d9b77e]">
            <span className="text-xs tracking-[3px] uppercase">
              Capturing Love. Creating Memories.
            </span>
          </div>

          <p className="text-gray-500 text-[10px] tracking-widest mt-10">
            © {new Date().getFullYear()} THE WEDDING STARS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
