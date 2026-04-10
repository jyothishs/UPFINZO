import React from 'react'
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import './hero.scss';
import left from '../../assets/images/left-hero-frame.svg';
import right from '../../assets/images/right-hero-frame.svg';

gsap.registerPlugin(ScrollTrigger);

function Hero() {
   const leftImg = useRef(null);
  const rightImg = useRef(null);
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // 🔥 1. PAGE LOAD ANIMATION
      const tl = gsap.timeline();

      tl.from([leftImg.current, rightImg.current], {
        x: (i) => (i === 0 ? -200 : 200),
        scale: 1.2,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      // 🔥 2. SCROLL ANIMATION
      gsap.fromTo(
        [leftImg.current, rightImg.current],
        {
          scale: 1,
          x: 0,
          opacity: 1,
        },
        {
          scale: 0.85,
          x: (i) => (i === 0 ? -300 : 300),
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

    }, heroRef);

    return () => ctx.revert(); // 🔥 cleanup (VERY IMPORTANT)
  }, []);

    /*******/
  
  return (
 <>
   {/* Hero section */}
      <section className='HeroSection'>
        <div className="heroBg"  ref={heroRef}>
            <div ref={leftImg} className="leftImg">
                <img src={left} alt="herobackground" />
            </div>
            <div ref={rightImg} className="leftImg">
                <img src={right} alt="herobackground" />
            </div>
        </div>
         <div className="container">
            <div className="heroContent">
                 <h1 className='fade-text'>AI-powered <span>Banking & Payment Solutions </span>  built for Modern Businesses</h1>
                <p className='fade-text'>UzOfin brings intelligent automation, real-time payments, and seamless financial operations together so you can scale without friction.</p>
                <div className="cta fade-text" >
                    <button className="cta-btn">Start Building <span></span></button>
                    <button className="cta-btn readBtn">Read Docs <span></span></button>
                </div>
            </div>
         </div>
    </section>
 </>
  )
}

export default Hero
