import React from 'react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'

function Contact() {
  return (
    <section id="contact" className=" relative py-32 px-6 bg-linear-to-br from-[#050816] via-[#081020] to-[#0A1022] text-white ">
      <div className="max-w-5xl mx-auto">

        <div className=" rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-16 text-center ">
          {/* Availability */}

            <div className="  inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 mb-8 " >
                <span className=" h-3 w-3 rounded-full bg-green-500 animate-pulse"/>
                <span className="text-sm">
                Available for opportunities
                </span>
            </div>

          {/* Heading */}

            <h2 className=" text-4xl md:text-6xl font-bold leading-tight ">
                Let's Build Something<br />Great Together
            </h2>

          {/* Description */}

          <p className=" mt-8 max-w-2xl mx-auto text-gray-400 text-lg ">
            If you need a modern web
            application, a responsive website or
            an engaging user experience, I'm
            your professional; Always ready and interested in meaningful
            projects.
          </p>

          {/* CTA Buttons */}

          <div
            className="
              flex
              flex-wrap
              justify-center
              gap-4
              mt-10
            "
          >
            <a
              href="mailto:veracruzjw@email.com"
              className="
                px-8
                py-4
                rounded-full
                bg-cyan-500
                hover:bg-cyan-400
                transition
                font-medium
              "
            >
              Email Me
            </a>

            <a
              href="/Vera-Olehi-Resume.pdf"
              download
              className="
                px-8
                py-4
                rounded-full
                border
                border-white/10
                hover:border-cyan-400
                transition
              "
            >
              Download Resume
            </a>
          </div>

          {/* Social Links */}

          <div
            className="
              flex
              justify-center
              gap-6
              mt-12
              text-2xl
            "
          >
            <a
              href="https://github.com/veracruzjw"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/veraolehi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/veraolehi/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400"
            >
              <FaInstagram />
            </a>

            <a
              href="mailto:veracruzjw@email.com"
              className="hover:text-cyan-400"
            >
              <HiOutlineMail />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact