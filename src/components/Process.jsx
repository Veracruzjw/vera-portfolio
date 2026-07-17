import React from 'react'
import { processSteps } from '../data/process'
import ProcessCard from './ProcessCard'


function Process() {
  return (
    <section
      id="process"
      className="
        py-32
        px-6
        bg-[#0B1120]
        text-white
      "
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p
            className="
              uppercase
              tracking-[0.3em]
              text-cyan-400
            "
          >
            Workflow
          </p>

          <h2
            className="
              text-4xl
              md:text-6xl
              font-bold
              mt-4
            "
          >
            How I Build Products
          </h2>

          <p
            className="
              mt-6
              text-gray-400
              max-w-2xl
              mx-auto
            "
          >
            Every project follows a structured process
            focused on usability, scalability and
            performance.
          </p>

        </div>

        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-4
            gap-6
          "
        >
          {processSteps.map((step, index) => (
            <ProcessCard
              key={step.number}
              step={step}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Process