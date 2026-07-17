import React, { useEffect, useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Loader from './components/Loader'

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timeout);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <CustomCursor />
      <Navbar />
    
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Process />
      <Contact />
      <Footer />
    
    </>
  )
}

export default App