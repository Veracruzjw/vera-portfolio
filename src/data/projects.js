import beautyapp from "../assets/beauty-spa-ecommerce-app.jpg";
import aucklandtutoring from "../assets/auckland-tutoring.jpg";
import googleclone from "../assets/google-clone.jpg";
import portfoliopage from "../assets/portfolio-page.jpg";
import favicongenerator from "../assets/favicon-generator-clone.jpg";
import workitlandingpage from "../assets/workit.jpg";
import meetlandingpage from "../assets/meet-landing-page.jpg";


export const projects = [
  {
    id: 1,
    title: "E-commerce Store",
    category: "Online Store",
    image: beautyapp,
    tech: ["React", "Tailwind", "TypeScript", "Framer Motion"],
    live: "https://beauty-spa-ecommerce-app.vercel.app/",
    github: "https://github.com/Veracruzjw/beauty-spa-ecommerce-app",
    featured: true,
  },

  {
    id: 2,
    title: "Auckland Maths Tutoring",
    category: "Business Website", 
    image: aucklandtutoring,
    tech: ["React", "Tailwind"],
    live: "https://tailwind-practice-project-tan.vercel.app/",
    github: "https://github.com/Veracruzjw/tailwind-practice-project",
  },

  {
    id: 3,
    title: "Google Page Clone",
    category: "Web Page",
    image: googleclone,
    tech: ["HTML", "CSS"],
    live: "https://veracruzjw.github.io/googleclone/",
    github: "https://github.com/Veracruzjw/googleclone",
  },

  {
    id: 4,
    title: "Portfolio Website",
    category: "Personal Brand",
    image: portfoliopage,
    tech: ["React", "Tailwind", "TypeScript", "Framer Motion"],
    live: "https://vera-portfolio-phi.vercel.app/",
    github: "https://github.com/Veracruzjw/vera-portfolio",
  },
  {
    id: 5,
    title: "Favicon Generator Replica",
    category: "Personal Project",
    image: favicongenerator,
    tech: ["React", "CSS"],
    live: "https://favicon-generator-card.vercel.app/",
    github: "https://github.com/Veracruzjw/favicon-generator-card/",
  },
  {
    id: 6,
    title: "Workit Landing Page",
    category: "Landing Page",
    image: workitlandingpage,
    tech: ["HTML", "CSS"],
    live: "https://workit-landing-page-teal.vercel.app/",
    github: "https://github.com/Veracruzjw/workit-landing-page",
  },
  {
    id: 7,
    title: "Meet Landing Page",
    category: "Landing Page",
    image: meetlandingpage,
    tech: ["HTML", "CSS"],
    live: "https://meet-landing-page-lemon.vercel.app/",
    github: "https://github.com/Veracruzjw/meet-landing-page",
  },
];