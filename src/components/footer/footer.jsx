import React from 'react';
import Abstract from '../../assets/images/footer-logo.png';
import fb from '../../assets/images/fb.png';
import x from '../../assets/images/x.png';
import insta from '../../assets/images/insta.png';
import linkdin from '../../assets/images/LindedIn.png';
import logo from '../../assets/images/logo.svg';

import './footer.scss';

const Footer = () => {
  const footerLinks = {
    products: ['AI Banking', 'Payment', 'Payout', 'Merchant Onboarding', 'FRM'],
    company: ['About Us', 'Help Center', 'Contact'],
    legal: ['Cookie Policy', 'Privacy Policy', 'Terms of Service']
  };

  return (
    <footer className="footer-container">
      <div className="container footer-content">

       
                <div className="footer-brand">
         <div className="logoFooter">
          <img src={logo} alt="logo upfinzo" />
         </div>
          <p className="description">
            Experience the new age of payments with UzOFin and explore 
            new growth opportunities to reach greater heights.
          </p>
        </div>

       
        <nav className="footer-nav">
          <div className="link-group">
            <h3>PRODUCTS</h3>
            <ul>
              {footerLinks.products.map(link => <li key={link}><a href={`#${link}`}>{link}</a></li>)}
            </ul>
          </div>
          
          <div className="link-group">
            <h3>COMPANY</h3>
            <ul>
              {footerLinks.company.map(link => <li key={link}><a href={`#${link}`}>{link}</a></li>)}
            </ul>
          </div>

          <div className="link-group">
            <h3>LEGAL</h3>
            <ul>
              {footerLinks.legal.map(link => <li key={link}><a href={`#${link}`}>{link}</a></li>)}
            </ul>
          </div>
        </nav>

      
        <div className="footer-social">
          <h3>SOCIAL</h3>
          <div className="social-links">
            <div class="social-links">
                <a href="https://linkedin.com/uzofin" class="social-item">
                <span class="icon-linkedin"><img src={linkdin} alt="" /></span><span>/uzofin</span>
                </a>
               <a href="https://linkedin.com/uzofin" class="social-item">
                <span class="icon-linkedin"><img src={fb} alt="" /></span><span>/uzofin</span>
                </a>
                <a href="https://linkedin.com/uzofin" class="social-item">
                <span class="icon-linkedin"><img src={insta} alt="" /></span><span>/uzofin</span>
                </a>
                <a href="https://linkedin.com/uzofin" class="social-item">
                <span class="icon-linkedin"><img src={x} alt="" /></span><span>/uzofin</span>
                </a>
        </div>
          </div>
        </div>
        
       

      </div>

      <div className="footer-bottom">
        <div className="container">
            <div className='inner-copy'>
                <p>Copyright © 2025 UzOFin. All rights reserved</p>
                <p>India (EN)</p>
            </div>

        </div>
       
      </div>
    </footer>
  );
};

export default Footer;