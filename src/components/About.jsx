import React from 'react'
import { timeline } from '../data/timeline';
import { motion} from 'framer-motion';

function About() {
  return (
    <section id="about" className="relative bg-[#0A1022] py-32 px-6 text-white">
        <div className="max-w-6xl mx-auto">

            <div className="text-center mb-24">
            <p className="text-cyan-400 uppercase tracking-[0.3em]">
                My Journey
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mt-4">
                Growth Through
                <span className="text-cyan-400"> Experience</span>
            </h2>
            </div>

            <div className="relative">

            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gray-800 -translate-x-1/2" />

            {timeline.map((item, index) => (
                <motion.div
                key={index}
                initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -100 : 100,
                }}
                whileInView={{
                    opacity: 1,
                    x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.7,
                }}
                className={`mb-24 flex ${
                    index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }`}
                >
                <div className="relative w-full md:w-[45%]">

                    {/* Dot */}
                    <div className="hidden md:block absolute top-8 w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]">
                    </div>

                    <div
                    className="
                        backdrop-blur-md
                        bg-white/5
                        border border-white/10
                        p-8
                        rounded-3xl
                        hover:border-cyan-400/40
                        transition-all
                        duration-300
                    "
                    >
                    <span className="text-cyan-400 font-semibold">
                        {item.year}
                    </span>

                    <h3 className="text-2xl font-bold mt-3">
                        {item.title}
                    </h3>

                    <p className="text-gray-400 mt-4 leading-relaxed">
                        {item.description}
                    </p>
                    </div>

                </div>
                </motion.div>
            ))}
            </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-32">

        <div className="text-center">
            <h3 className="text-5xl font-bold text-cyan-400">
            25+
            </h3>
            <p className="text-gray-400 mt-2">
            Projects Built
            </p>
        </div>

        <div className="text-center">
            <h3 className="text-5xl font-bold text-cyan-400">
            6+
            </h3>
            <p className="text-gray-400 mt-2">
            Years of Experience
            </p>
        </div>

        <div className="text-center">
            <h3 className="text-5xl font-bold text-cyan-400">
            100%
            </h3>
            <p className="text-gray-400 mt-2">
            Responsive Design
            </p>
        </div>

        </div>
    </section>
  )
}

export default About