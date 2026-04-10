import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import './support.scss';

const CARDS = [
  { id: 1, header: "Step-by-step guide", paragraph: "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed", link: { label: "Know More", to: "/docs" } },
  { id: 2, header: "Scalability & Integration", paragraph: "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed", link: { label: "Know More", to: "/components" } },
  { id: 3, header: "SaaS based solution", paragraph: "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. ", link: { label: "Know More", to: "/api" } },
  { id: 4, header: "Step-by-step guide", paragraph: "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed.", link: { label: "Know More", to: "/tutorials" } },
  { id: 5, header: "Scalability & Integration", paragraph: "Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed.", link: { label: "Know More", to: "/community" } },
];

function Support() {
  const trackRef = useRef(null);
  const timeline = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      // 1. CLONING LOGIC
      const currentItems = track.querySelectorAll(".marquee-card");
      if (currentItems.length === CARDS.length) {
        currentItems.forEach((item) => {
          const clone = item.cloneNode(true);
          track.appendChild(clone);
        });
      }

      // 2. HORIZONTAL MOVEMENT (The Infinite Loop)
      // We use a simple tween instead of a timeline for the x movement
      // to ensure it never "ends" or hitches.
      timeline.current = gsap.to(track, {
        xPercent: -50,
        duration: 25,
        ease: "none",
        repeat: -1,
      });

      // 3. VERTICAL FLOATING (Independent Tweens)
      const allCards = track.querySelectorAll(".marquee-card");
      allCards.forEach((card, i) => {
        const isEven = (i % CARDS.length) % 2 === 0;
        
        gsap.fromTo(card, 
          { y: isEven ? -50 : 50 },
          {
            y: isEven ? 50 : -50,
            duration: 2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            // We add these to the context so they pause when we call pause() on the track
          }
        );
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  // One function to stop ALL GSAP animations globally within this component
  const toggleAnimation = (pause) => {
    if (pause) {
      gsap.globalTimeline.pause(); // Effectively stops the marquee and the bobbing
    } else {
      gsap.globalTimeline.play();
    }
  };

  return (
    <section className="support">
      <div className="headSupport">
        <h3>24/7 support</h3>
        <h2>Industry <span>Standard</span> </h2>
      </div>

      <div className="supportSlider">
        <div className="marquee-viewport" style={{ overflow: 'hidden', width: '100%' }}>
          <div 
            className="marquee-track" 
            ref={trackRef}
            onMouseEnter={() => toggleAnimation(true)}
            onMouseLeave={() => toggleAnimation(false)}
            style={{ 
              display: 'flex', 
              width: 'max-content',
              willChange: 'transform' // Performance optimization
            }}
          >
            {CARDS.map((card, index) => (
              <div key={`${card.id}-${index}`} className="marquee-card">
                <h3 className="marquee-card__header">{card.header}</h3>
                <p className="marquee-card__paragraph">{card.paragraph} <Link to={card.link.to} className="marquee-card__link">
                  {card.link.label}
                </Link></p>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Support;