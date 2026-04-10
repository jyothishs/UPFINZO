import React from 'react'
import brave from '../../assets/images/c1.png';
import circle from '../../assets/images/c2.png';
import discord from '../../assets/images/c3.png';
import google from '../../assets/images/c4.png';
import jump from '../../assets/images/c5.png';
import lolla from '../../assets/images/c6.png';
import magic from '../../assets/images/c7.png';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

 import './companies.scss';

export default function Companies() {


  return (
   <>
     <section className='sectionCompany'>
         <div className="container">
             <h3 className='fade-text'>Powering tools and integration for companies around the world</h3>
             <div className="companyLogo">
                <div className="c-logo fade-text" >
                    <img src={brave} alt="brave" />
                </div>
                <div className="c-logo fade-text">
                    <img src={circle} alt="circle" />
                </div>
                <div className="c-logo fade-text">
                    <img src={discord} alt="circle" />
                </div>
                <div className="c-logo fade-text">
                    <img src={google} alt="circle" />
                </div>
                <div className="c-logo fade-text">
                    <img src={jump} alt="circle" />
                </div>
                <div className="c-logo fade-text">
                    <img src={lolla} alt="circle" />
                </div>
               <div className="c-logo fade-text">
                    <img src={magic} alt="circle" />
                </div>
             </div>
         </div>
     </section>
   </>
  )
}
