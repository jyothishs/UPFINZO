import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import logo from '../../assets/images/logo.svg';
import down from '../../assets/images/dropdown-down.svg';
import right from '../../assets/images/right-arrow.svg';

import './header.scss';

function Header() {

     const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
        <nav className="navbar container">

      {/* Logo */}

      <a className="logo" href="#">
        <img src={logo} alt="logo" className="logo-img" />
      </a>

  
    <div className={`nav-center ${menuOpen ? "open" : ""}`}>

        <NavLink
            to="/"
            className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
            }
        >
            AI Banking
        </NavLink>

       
        <div className="has-dropdown">
            <NavLink to="/payments" className="nav-link">
            Payments
            <span className="chevron"><img src={down} alt="" /></span>
            </NavLink>

            <div className="dropdown">
            <Link className="drop-item" to="/card-payments">Card Payments</Link>
            <Link className="drop-item" to="/bank-transfers">Bank Transfers</Link>
            <Link className="drop-item" to="/realtime">Real-time Payments</Link>
            <Link className="drop-item" to="/payment-links">Payment Links</Link>
            </div>
        </div>


        <div className="has-dropdown">
            <NavLink to="/payouts" className="nav-link">
            Payouts
            <span className="chevron"><img src={down} alt="" /></span>
            </NavLink>

            <div className="dropdown">
            <Link className="drop-item" to="/">Home</Link>
            <Link className="drop-item" to="/PaymentPage">Payment</Link>
            </div>
        </div>

   
        <NavLink
            to="/support"
            className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
            }
        >
            Support
        </NavLink>

        </div>


      <button className="cta-btn">Start Building <span></span></button>

      {/* Hamburger */}
      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
    
    </header>
  );
}

export default Header;