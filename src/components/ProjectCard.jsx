import React from 'react'
import { motion} from 'framer-motion';


function ProjectCard({ project, large = false }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.3,
      }}
      className={`
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-md
        ${large ? "md:col-span-2 md:row-span-1" : ""}
      `}
    >
        
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="
            h-60
            w-full
            object-cover object-top
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />
      </div>

      {/* Overlay */}
      <div className="p-6">
        
        <span className="text-cyan-400 text-sm">
          {project.category}
        </span>

        <h3 className="text-2xl font-bold mt-2">
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="
                text-xs
                px-3
                py-1
                rounded-full
                bg-white/10
              "
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-3 mt-6">

          <a
            href={project.live}
            className="
              px-4 py-2
              bg-cyan-500
              rounded-full
            "
          >
            Live Demo
          </a>

          <a
            href={project.github}
            className="
              px-4 py-2
              border border-white/20
              rounded-full
            "
          >
            GitHub
          </a>

        </div>

      </div>
    </motion.div>
  )
}

export default ProjectCard