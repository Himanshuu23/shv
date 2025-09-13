import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import spideySrc from '/assets/spiderman.png';

gsap.registerPlugin(ScrollTrigger);

export default function Spidey({ triggerSpidey, setTriggerSpidey }) {
  const node = useRef(null);
  const [currentSide, setCurrentSide] = useState('left');

  useEffect(() => {
    if (triggerSpidey) {
      const sides = ['left', 'right'];
      const newSide = sides[Math.floor(Math.random() * sides.length)];
      setCurrentSide(newSide);

      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      
      let startPos, endPos;
      
      if (newSide === 'left') {
        startPos = { 
          x: -screenWidth * 0.3, 
          y: Math.random() * screenHeight * 0.6 + screenHeight * 0.2 
        };
        endPos = { 
          x: screenWidth * 0.3, 
          y: Math.random() * screenHeight * 0.6 + screenHeight * 0.2 
        };
      } else {
        startPos = { 
          x: screenWidth * 0.3, 
          y: Math.random() * screenHeight * 0.6 + screenHeight * 0.2 
        };
        endPos = { 
          x: -screenWidth * 0.3, 
          y: Math.random() * screenHeight * 0.6 + screenHeight * 0.2 
        };
      }

      gsap.killTweensOf(node.current);
      
      gsap.set(node.current, { 
        x: startPos.x, 
        y: startPos.y, 
        opacity: 0,
        scale: 0.8,
        rotation: newSide === 'left' ? -15 : 15
      });

      const tl = gsap.timeline();
      
      tl.to(node.current, {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
      .to(node.current, {
        x: endPos.x,
        y: endPos.y,
        rotation: newSide === 'left' ? 15 : -15,
        duration: 1.5,
        ease: 'power1.inOut'
      }, '-=0.1')
      .to(node.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        ease: 'power2.in'
      });

      setTimeout(() => setTriggerSpidey(false), 2100);
    }

    return () => {
      gsap.killTweensOf(node.current);
    };
  }, [triggerSpidey, setTriggerSpidey]);

  return (
    <img 
      src={spideySrc} 
      alt="Spidey" 
      ref={node} 
      className="spidey"
      style={{
        filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))',
        transformOrigin: 'center'
      }}
    />
  );
}