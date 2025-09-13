import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection3({ setTriggerSpidey }) {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      scroller: '[data-scroll-container]',
      start: 'top 50%',
      onEnter: () => setTriggerSpidey(true),
      once: true,
    });

    gsap.to(imageRef.current, {
      y: 20,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: 'power1.inOut'
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [setTriggerSpidey]);

  return (
    <section ref={sectionRef} className="relative h-screen flex items-center justify-between text-left text-white px-12 bg-gradient-to-br from-green-900 via-green-800 to-green-900" data-scroll-section>
      <div className="z-10 max-w-2xl">
        <h1 className="text-6xl font-black mb-5 bg-gradient-to-br from-white to-green-400 bg-clip-text text-transparent drop-shadow-lg tracking-wider font-inter">HULK</h1>
        <p className="text-xl text-green-100 leading-relaxed mb-8 font-normal drop-shadow-md font-inter">
          Dr. Robert Bruce Banner, transformed into the Hulk, is a gamma-irradiated powerhouse, a key member of the Avengers, known for his incredible strength and uncontrollable rage.
        </p>
        <a href="#" className="text-green-400 border-2 border-green-400 px-6 py-3 rounded-lg transition-all duration-300 inline-block font-inter font-semibold text-base uppercase tracking-wider hover:bg-green-400 hover:text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-400/30">READ MORE</a>
      </div>
      <div ref={imageRef} className="relative w-[500px] h-[700px] bg-cover bg-center bg-no-repeat opacity-70 will-change-transform" style={{ backgroundImage: 'url(/hulk.png)' }}></div>
    </section>
  );
}