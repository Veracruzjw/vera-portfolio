import React from 'react'
import { motion } from 'framer-motion';



function Hero() {

const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] text-white flex items-center justify-center px-6">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-cyan-400 tracking-widest uppercase text-sm"
        >
          Frontend Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Building interfaces
          <br />
          people remember.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-gray-400 max-w-2xl mx-auto text-lg"
        >
          I craft modern web experiences with React,
          Tailwind CSS, animations and performance-first
          development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <button  onClick={() => scrollToSection("projects")} className="bg-cyan-500 hover:bg-cyan-400 transition px-8 py-4 rounded-full font-medium">
            View Projects
          </button>

          <button onClick={() => scrollToSection("contact")} className="border border-gray-700 hover:border-cyan-500 transition px-8 py-4 rounded-full">
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
        }}
        className="absolute bottom-10 text-gray-400"
      >
        ↓
      </motion.div>
    </section>

  )
}

export default Hero