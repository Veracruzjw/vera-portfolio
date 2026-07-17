import React from 'react'
import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      exit={{
        opacity: 0,
      }}
      className="
        fixed
        inset-0
        z-999
        bg-[#050816]
        flex
        items-center
        justify-center
      "
    >
      <div className="text-center">

        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="
            text-6xl
            font-black
            text-white
          "
        >
          Get Ready To See Vera's Portfolio
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.4,
          }}
          className="
            mt-4
            text-cyan-400
          "
        >
          Loading Experience...
        </motion.p>

      </div>
    </motion.div>
  )
}

export default Loader