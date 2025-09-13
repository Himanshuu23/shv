import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection2({ setTriggerSpidey }) {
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
    <section ref={sectionRef} className="relative h-screen flex items-center justify-between px-12 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900" data-scroll-section>
      <div ref={imageRef} className="relative w-[500px] h-[700px] bg-cover bg-center bg-no-repeat opacity-70 will-change-transform" style={{ backgroundImage: 'url(/captain_america.png)' }}></div>
      <div className="z-10 max-w-2xl text-right">
        <h1 className="text-6xl font-black mb-5 bg-gradient-to-br from-white to-blue-400 bg-clip-text text-transparent drop-shadow-lg tracking-wider font-inter">CAPTAIN AMERICA</h1>
        <p className="text-xl text-slate-200 leading-relaxed mb-8 font-normal drop-shadow-md font-inter">
          Steve Rogers, transformed by the Super-Soldier Serum, is the living symbol of freedom and the moral compass of the Avengers, wielding his indestructible vibranium shield.
        </p>
        <a href="#" className="text-blue-400 border-2 border-blue-400 px-6 py-3 rounded-lg transition-all duration-300 inline-block font-inter font-semibold text-base uppercase tracking-wider hover:bg-blue-400 hover:text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-400/30">READ MORE</a>
      </div>
    </section>
  );
}