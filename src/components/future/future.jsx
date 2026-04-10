import React from 'react'
import Abstract from '../../assets/images/Abstract.png';

import './future.scss';

function future() {
  return (
    <section className='futureSec'>
        <div className="container">
            <div className="bgFuture fade-text" >
                <img src={Abstract} alt="bg" />
            </div>
            <div className="content">
 <h2 className='fade-text'>The future of your
        industry <span>starts here</span> </h2>
    <div className="cta fade-text "  >
                    <button className="cta-btn">Start Building <span></span></button>
                    <button className="cta-btn readBtn">Read Docs <span></span></button>
            </div>
            </div>
       
        </div>

    </section>
  )
}

export default future
