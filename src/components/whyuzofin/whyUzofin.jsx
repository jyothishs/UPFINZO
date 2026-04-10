import React from 'react'
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import './whyuzofin.scss';

const rows = [
  {
    direction: "left",
    links: [
      { title: "Unified Dashboard",    sub: "Manage banking, payments, and merc" },
      { title: "AI-Driven Decisions",     sub: "Automate approvals, verification, and financial operations." },
      { title: "Fraud Detection",        sub: "Manage banking, payments, and merchants in one place" },
      { title: "Unified Dashboard",    sub: "Manage banking, payments, and merc" },
      { title: "AI-Driven Decisions",     sub: "Automate approvals, verification, and financial operations." },
      { title: "Fraud Detection",        sub: "Manage banking, payments, and merchants in one place" },
    ],
  },
  {
    direction: "right",
    links: [
      { title: "Developer-Friendly APIs",          sub: "Build, integrate, and launch faster." },
      { title: "Enterprise-Grade Security", sub: "Bank-level encryption and compliance." },
      { title: "Developer-Friendly APIsites",        sub: "Build, integrate, and launch faster." },
    { title: "Developer-Friendly APIs",          sub: "Build, integrate, and launch faster." },
      { title: "Enterprise-Grade Security", sub: "Bank-level encryption and compliance." },
      { title: "Developer-Friendly APIsites",        sub: "Build, integrate, and launch faster." },
    ],
  },
  {
    direction: "left",
    links: [
      { title: "Scalable Infrastructure",        sub: "Designed for startups to enterprises." },
      { title: "Enterprise-Grade Security",      sub: "Stay audit-ready with automated regulatory reporting." },
       { title: "Scalable Infrastructure",        sub: "Designed for startups to enterprises." },
      { title: "Enterprise-Grade Security",      sub: "Stay audit-ready with automated regulatory reporting." },
       { title: "Scalable Infrastructure",        sub: "Designed for startups to enterprises." },
      { title: "Enterprise-Grade Security",      sub: "Stay audit-ready with automated regulatory reporting." },
    ],
  },
];
 
function ArrowIcon() {
  return (
<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
<path d="M2.67522 15.9807L0.848527 14.154L11.8087 3.19382L1.76187 3.19382L1.76187 0.599913H16.2293V15.0673L13.6354 15.0673L13.6354 5.02051L2.67522 15.9807Z" fill="white" stroke="#030303" strokeWidth="1.2"/>
</svg>
  );
}
 
function MarqueeRow({ links, direction }) {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const duplicated = [...links, ...links];
 
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
 
    const itemCount = track.children.length / 2;
    let halfW = 0;
    for (let c = 0; c < itemCount; c++) {
      halfW += track.children[c].getBoundingClientRect().width + 12;
    }
 
    const duration = halfW / 55;
 
    if (direction === "left") {
      gsap.set(track, { x: 0 });
      tweenRef.current = gsap.to(track, { x: -halfW, duration, ease: "none", repeat: -1 });
    } else {
      gsap.set(track, { x: -halfW });
      tweenRef.current = gsap.to(track, { x: 0, duration, ease: "none", repeat: -1 });
    }
 
    return () => tweenRef.current?.kill();
  }, [direction]);
 
  return (
    <div
      className="marquee-row"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.resume()}
    >
      <div className="marquee-track" ref={trackRef}>
        {duplicated.map((link, i) => ( 
          <a key={i} href="#" className="marquee-link">
            <div className='linkCont'>
                <div className="marquee-link__top">
                <span className="marquee-link__title">{link.title}</span>
                </div>
                <p className="marquee-link__sub">{link.sub}</p>
            </div>
            <div className="arrow">
                  <ArrowIcon />
            </div>

          </a>
        ))}
      </div>
    </div>
  );
}

function whyUzofin() {
 
  return (
    <section className="why">
        <div className="container">
            <h2>Why <span>UzOFin?</span></h2>
            <h3>Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.</h3>

           <div className="marquee-section__rows">
                {rows.map((row, i) => (
                <MarqueeRow key={i} links={row.links} direction={row.direction} />
                ))}
          </div>
        </div>

    </section>
  )
}

export default whyUzofin
