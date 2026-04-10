import React from 'react'
import { useEffect, useRef } from "react";
import lftSlice from '../../assets/images/connect-left.png';
import rltSlice from '../../assets/images/connect-right.png';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import './api.scss';

function api() {

const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // LEFT IMAGE
      gsap.fromTo(
        leftRef.current,
        {
          x: -900,
          opacity: 0,
              scale: 5,
        },
        {
          x: 0,
          opacity: 1,
              scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 40%",
            scrub: true,
          },
        }
      );

      // RIGHT IMAGE
      gsap.fromTo(
        rightRef.current,
        {
          x: 900,
          opacity: 0,
              scale: 5,
        },
        {
          x: 0,
          opacity: 1,
              scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 40%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className='sectionApi'  ref={sectionRef}>
        <div className="bgApi">
            <div className="left-slice" ref={leftRef}>
                <img src={lftSlice} alt="bg-api" />
            </div>
            <div className="right-slice" ref={rightRef}>
                <img src={rltSlice} alt="bg-api" />
            </div>
        </div>
          <div className="container">
              <div className="contentApi">
                <h2>Build Faster with Our <span>Powerful API’s</span> </h2>
                <h3>Plug into secure, developer-friendly financial API’s and launch in days, not months</h3>
                <button className="cta-btn">Start Building <span></span></button>
              </div>
          </div>
      </section>
    </>
  )
}

export default api
