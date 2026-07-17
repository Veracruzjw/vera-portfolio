import React from 'react'
import SkillNode from './SkillNode'
import { skills } from '../data/skills'

function Skills() {
  return (
    <section
      id="skills"
      className="
        py-32
        px-6
        bg-linear-to-br from-[#050816] to-[#0D1328]
        text-white
      "
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-24">

          <p
            className="
              uppercase
              tracking-[0.3em]
              text-cyan-400
            "
          >
            Tech Arsenal
          </p>

          <h2
            className="
              text-4xl
              md:text-6xl
              font-bold
              mt-4
            "
          >
            Technologies I Work With
          </h2>

          <p
            className="
              text-gray-400
              mt-6
              max-w-2xl
              mx-auto
            "
          >
            Building performant, accessible
            and visually engaging experiences.
          </p>

        </div>

        <div
          className="
            grid
            md:grid-cols-3
            gap-8
          "
        >
          {skills.map((skill) => (
            <SkillNode
              key={skill.name}
              skill={skill}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills