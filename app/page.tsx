"use client"

import About from "../components/About"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import Hero from "../components/Hero"
import HowToParticipate from "../components/HowToParticipate"
import Timeline from "../components/Timeline"


export default function Home() {
  return (
    <>
      <div className="element">
        <Hero />
        <div className="h-10" />
        <About />
        <Timeline />
        <div className="h-10" />
        <HowToParticipate />
        <Contact />
        <Footer />
      </div>
    </>
  )
}