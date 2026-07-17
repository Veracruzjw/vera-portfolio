import React from 'react'
import { motion } from "framer-motion";

function ProcessCard({ step, index }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.15,
      }}
      whileHover={{
        y: -8,
      }}
      className="
        relative
        group
      "
    >
      <div
        className="
          h-full
          rounded-3xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          p-8
          transition-all
          duration-300
          hover:border-cyan-400/40
        "
      >
        <span
          className="
            text-6xl
            font-black
            text-cyan-400/30
          "
        >
          {step.number}
        </span>

        <h3
          className="
            mt-6
            text-2xl
            font-bold
          "
        >
          {step.title}
        </h3>

        <p
          className="
            mt-4
            text-gray-400
            leading-relaxed
          "
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  )
}

export default ProcessCard