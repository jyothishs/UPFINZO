import React from 'react'
import Spiral from '../../assets/images/spiral.svg';
import businessbg from '../../assets/images/bg-business.png';
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import './business.scss';

export default function Business() {

    const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
   gsap.set(el, { rotate: 0 });
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: "none" },});

    tl
      
      .to(el, {
        rotate: "+=360",
        duration: 10,
        ease: "none",
      })

    
      .to(el, {
        rotate: "+=60",
        duration: 6,
        ease: "power3.out",
      })

     
      .to(el, {
        rotate: "-=20",
        duration: 6,
        ease: "power2.out",
      })

    .to(el, {
         rotate: "+=60",
        scale: 1.1,
        duration: 6,
        ease: "power3.out",
      })

      .to(el, {
        rotate: "+=360",
        duration: 10,
         scale: 1.1,
        ease: "power2.in",
      })

     
      .to(el, {
        rotate: "+=360",
        duration: 10,
        ease: "none",
      })

      
      .to(el, {
         rotate: "+=60",
        scale: 1.1,
        duration: 6,
        ease: "power3.out",
      })

      
      .to(el, {
         rotate: "-=20",
        scale: 1,
        duration: 6,
        ease: "power3.inOut",
      })

      .to(el, {
        rotate: "+=360",
        duration: 10,
        ease: "power3.inOut",
      });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <>
       <section className='business'>
           <div className="backgroundImg">
              <img src={businessbg} alt="business" />
           </div>
            <div className="container">
                <div className="rowOuter">
                    <div className="leftContent">
                        <h2 className='fade-text'>Your Business Pays Are Now Faster and Secure</h2>
                        <div className="rotateImg shape"  >
                            <img src={Spiral} alt="spiral image" ref={ref} />
                        </div>
                    </div>
                    <div className='rightContent'>
                    <div className="textGroup">
                        <h2 className='fade-text'>11.5M+</h2>
                        <h3 className='fade-text'>Transactions processed monthly</h3>
                    </div>
                    <div className="textGroup">
                        <h2 className='fade-text'>99.9%</h2>
                        <h3 className='fade-text'>Platform uptime and reliability</h3>
                    </div>
                    <div className="textGroup">
                        <h2 className='fade-text'>70% <span>Faster</span></h2>
                        <h3 className='fade-text'>Merchant onboarding with AI automation</h3>
                    </div>
                    </div>
                </div>
                <div className="intlRow">
                    <div className="leftIntl">
                        <h2 className='fade-text'>Our Intelligent Financial Suite</h2>
                        <h3 className='fade-text'>Tools that accelerate every step of your financial workflow.</h3>
                    </div>
                    <div className="rightIntl">
                        <div className="col">
                            <div className="feature-block fade-text">
                                <div className="feature-label ">AI Banking</div>
                                    <p className="feature-desc">Smart, automated digital banking for businesses. Instant onboarding, intelligent insights, and real-time account operations.</p>
                                    <div className="stat-num"><span className="asterisk">*</span>3,969</div>
                                    <div className="stat-label">Transactions per second</div>
                                </div>
                                <div className="feature-block fade-text">
                                    <div className="feature-label">Payouts</div>
                                    <p className="feature-desc">Bulk, automated payouts built for high-volume businesses. Reliable, trackable, and lightning-fast disbursements.</p>
                                    <div className="stat-num"><span className="asterisk">*</span>163,077,581,394</div>
                                    <div className="stat-label">Total transactions</div>
                                </div>
                        </div>
                         <div className="col">
                           <div className="feature-block fade-text">
                                <div className="feature-label">Payments</div>
                                <p className="feature-desc">Fast, secure, and scalable payment infrastructure. Send and receive money globally with ease.</p>
                                <div className="stat-num"><span className="asterisk">*</span>1,675</div>
                                <div className="stat-label">Validator nodes</div>
                            </div>
                            <div className="feature-block fade-text">
                                    <div className="feature-label">Merchant Onboarding</div>
                                    <p className="feature-desc">Frictionless onboarding for merchants at any scale. Automated KYC, verification, and risk assessments—done in minutes.</p>
                                    <div className="stat-num">100%</div>
                                    <div className="stat-label">On-time merchant onboard</div>
                            </div>
                        </div>
                      
                    </div>
                </div>
            </div>
       </section>
    </>
  )
}
