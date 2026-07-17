import React from 'react'
import { motion } from "framer-motion";

function SkillNode({ skill }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.08,
      }}
      className="
        group
        relative
        cursor-pointer
        hover:z-50
      "
    >
      <div
        className="
          px-6
          py-4
          rounded-2xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-md
          transition-all
          duration-300
          hover:border-cyan-400/40
          hover:shadow-[0_0_40px_rgba(34,211,238,.25)]
        "
      >
        <h3 className="font-semibold">
          {skill.name}
        </h3>
      </div>

      <div
        className="
          absolute
          top-full
          left-1/2
          -translate-x-1/2
          mt-3
          opacity-0
          group-hover:opacity-100
          transition
          pointer-events-none
          whitespace-nowrap
        "
      >
        <div
          className="
            bg-[#0B1220]
            border
            border-white/10
            rounded-xl
            p-3
            text-sm
          "
        >
          <p>{skill.years}</p>
          <p>{skill.projects} Projects</p>
        </div>
      </div>
    </motion.div>
  )
}

export default SkillNode