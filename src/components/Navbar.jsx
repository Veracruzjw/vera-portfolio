import React, { useEffect, useState } from 'react'
import { Link } from 'react-scroll';

const links = [
  { name: "About", to: "about" },
  { name: "Projects", to: "projects" },
  { name: "Skills", to: "skills" },
  { name: "Process", to: "process" },
  { name: "Contact", to: "contact" },
];

function Navbar() {

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
    }, []);

  return (
    <header
      className={`
        fixed
        top-6
        left-1/2
        -translate-x-1/2
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? "bg-white/10 backdrop-blur-xl border border-white/10"
            : "bg-transparent"
        }
      `}
    >
      <nav
        className="
          flex
          items-center
          gap-8
          px-8
          py-4
          rounded-full
          text-white
        "
      >
        <div className="font-bold text-cyan-400">
          VC
        </div>

        {links.map((link) => (
          <Link
            key={link.name}
            to={link.to}
            smooth
            duration={600}
            offset={-100}
            spy
            activeClass="text-cyan-400"
            className="
              cursor-pointer
              transition
              hover:text-cyan-400
            "
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default Navbar