import React from 'react'
import Navbar from '../Components/Navbar'
import Herobanner from '../Components/Herobanner'
import About from '../Components/About'
import Projects from '../Components/Projects'
import Skills from '../Components/Skills'
import AiWorkflow from '../Components/AiWorkflow'
import ContactMe from '../Components/ContactMe'
import Island from '../Components/Island'

function Home() {
  return (
    <>
      <Navbar />
      <Herobanner />
      <About />
      <Skills />
      <Projects />
      <AiWorkflow />
      <ContactMe />
      <Island />
    </>
  )
}

export default Home
