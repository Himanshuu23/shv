import { useState, useEffect, useRef } from 'react'
import LocomotiveScroll from 'locomotive-scroll'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Spidey from './components/Spidey'
import ChatAI from './components/ChatAI'
import HeroSection1 from './pages/HeroSection1'
import HeroSection2 from './pages/HeroSection2'
import HeroSection3 from './pages/HeroSection3'
import HeroSection4 from './pages/HeroSection4'
import Navbar from './components/Navbar'
import 'locomotive-scroll/dist/locomotive-scroll.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const containerRef = useRef(null)
  const locoRef = useRef(null)
  const [triggerSpidey, setTriggerSpidey] = useState(false);

  useEffect(() => {
    locoRef.current = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
      multiplier: 1,
      class: 'is-revealed'
    })

    // connect ScrollTrigger to locomotive-scroll
    ScrollTrigger.scrollerProxy(containerRef.current, {
      scrollTop(value) {
        return arguments.length ? locoRef.current.scrollTo(value) : locoRef.current.scroll.instance.scroll.y
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
      },
      pinType: containerRef.current.style.transform ? 'transform' : 'fixed'
    })

    locoRef.current.on('scroll', ScrollTrigger.update)

    ScrollTrigger.addEventListener('refresh', () => locoRef.current.update())
    ScrollTrigger.refresh()

    return () => {
      if (locoRef.current) locoRef.current.destroy()
    }
  }, [])

  return (
    <div data-scroll-container ref={containerRef} style={{ minHeight: '100vh' }}>
      <Navbar />
      <Spidey triggerSpidey={triggerSpidey} setTriggerSpidey={setTriggerSpidey} />
      <div data-scroll-section><HeroSection1 setTriggerSpidey={setTriggerSpidey} /></div>
      <div data-scroll-section><HeroSection2 setTriggerSpidey={setTriggerSpidey} /></div>
      <div data-scroll-section><HeroSection3 setTriggerSpidey={setTriggerSpidey} /></div>
      <div data-scroll-section><HeroSection4 setTriggerSpidey={setTriggerSpidey} /></div>
      <ChatAI />
    </div>
  )
}
