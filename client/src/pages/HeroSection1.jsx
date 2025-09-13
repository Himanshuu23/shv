import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection1 = ({ setTriggerSpidey }) => {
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
    <section ref={sectionRef} className="relative h-screen flex items-center justify-between text-left text-white px-12 bg-gradient-to-br from-red-600 via-red-700 to-red-800" data-scroll-section>
      <div className="z-10 max-w-2xl">
        <h1 className="text-6xl font-black mb-5 bg-gradient-to-br from-white to-yellow-400 bg-clip-text text-transparent drop-shadow-lg tracking-wider font-inter">IRON MAN</h1>
        <p className="text-xl text-slate-100 leading-relaxed mb-8 font-normal drop-shadow-md font-inter">
          Anthony Edward "Tony" Stark was a billionaire industrialist, a founding member of the Avengers, and the former CEO of Stark Industries, a company originally started by his father, Howard Stark.
        </p>
        <a href="#" className="text-yellow-400 border-2 border-yellow-400 px-6 py-3 rounded-lg transition-all duration-300 inline-block font-inter font-semibold text-base uppercase tracking-wider hover:bg-yellow-400 hover:text-red-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-yellow-400/30">READ MORE</a>
      </div>
      <div ref={imageRef} className="relative w-[500px] h-[700px] bg-cover bg-center bg-no-repeat opacity-70 will-change-transform" style={{ backgroundImage: 'url(/iron_man.png)' }}></div>
    </section>
  );
};

export default HeroSection1;