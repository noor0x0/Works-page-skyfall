import React, { useState, useEffect } from 'react';
import './Header.css';
import MainBanner from '../assets/main_image.png';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header-container">
      {/* --- القسم العلوي مع الصورة الخلفية --- */}
      <div className="hero-section">
        {/* إزالة طبقة اللون البنفسجي */}
        
        {/* الصورة الخلفية فقط */}
        <img 
          src={MainBanner} 
          alt="Main Website Banner" 
          className="hero-background" 
        />
        
        {/* طبقة تظليل خفيف جداً فقط لتحسين قراءة النص */}
        <div className="text-overlay"></div>
        
        {/* شريط التنقل الفاخر */}
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
          <div className="nav-container">
            {/* الشعار */}
            <div className="logo">
              
              <div className="logo-text-container">
                <h1 className="logo-text">Skyfall Enterprises</h1>
              </div>
            </div>
            
            {/* قائمة التنقل الرئيسية */}
            <ul className="nav-links">
              <li className="nav-item">
                <a href="#home" className="nav-link">
                  <span className="link-text">Home</span>
                  <span className="link-underline"></span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#services" className="nav-link">
                  <span className="link-text">Services</span>
                  <span className="link-underline"></span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#work" className="nav-link">
                  <span className="link-text">Work</span>
                  <span className="link-underline"></span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#process" className="nav-link">
                  <span className="link-text">Process</span>
                  <span className="link-underline"></span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#about" className="nav-link">
                  <span className="link-text">About</span>
                  <span className="link-underline"></span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#careers" className="nav-link">
                  <span className="link-text">Careers</span>
                  <span className="link-underline"></span>
                </a>
              </li>
            </ul>
            
            {/* زر الاتصال */}
            <a href="#contact" className="contact-btn">
              <span className="btn-text">Contact Us</span>
            </a>
            
            {/* زر القائمة للموبايل */}
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className={`menu-line ${mobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`menu-line ${mobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`menu-line ${mobileMenuOpen ? 'open' : ''}`}></span>
            </button>
          </div>
        </nav>
        
        {/* قائمة الموبايل */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-content">
            <a href="#home" className="mobile-link">Home</a>
            <a href="#services" className="mobile-link">Services</a>
            <a href="#work" className="mobile-link">Work</a>
            <a href="#process" className="mobile-link">Process</a>
            <a href="#about" className="mobile-link">About</a>
            <a href="#careers" className="mobile-link">Careers</a>
            <a href="#contact" className="mobile-contact-btn">Contact Us</a>
          </div>
        </div>
        
        {/* المحتوى النصي في الوسط */}
        <div className="hero-content">
          <div className="title-wrapper">
            <h2 className="hero-title">Our Works</h2>
            <div className="title-line"></div>
          </div>
          <p className="hero-subtitle">
            Discover a portfolio of visually stunning and strategically crafted digital projects that showcase our creativity and expertise.
          </p>
          
          
        </div>
        
        </div>
      
      {/* --- القسم السفلي بزوايا منحنية --- */}
      <div className="curved-section">
        <div className="curve-decoration">
          <div className="curve-dot"></div>
          <div className="curve-dot"></div>
          <div className="curve-dot"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;