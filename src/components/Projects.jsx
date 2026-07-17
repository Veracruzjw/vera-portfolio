import React from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'


function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#050816] py-32 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.3em] text-cyan-400">
            Selected Work
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            Featured Projects
          </h2>

        </div>

        <div
          className="
            grid
            md:grid-cols-3
            gap-6
            auto-rows-[480px]
          "
        >

          <ProjectCard project={projects[0]} large />

          <ProjectCard project={projects[1]} />

          <ProjectCard project={projects[2]} />

          <ProjectCard project={projects[3]} large />
          
          <ProjectCard project={projects[4]} />

          <ProjectCard project={projects[5]} />
          
          <ProjectCard project={projects[6]} />

        </div>

      </div>
    </section>
    
  )
}

export default Projects