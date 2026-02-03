import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* القسم العلوي مع نص التحفيز */}
        <div className="footer-top">
          <div className="cta-section">
            <h2 className="cta-title">
              Let us Bring your Ideas to Life in the Digital World.
            </h2>
            <p className="cta-description">
              No matter which services you choose, we are committed to delivering 
              exceptional results that exceed your expectations. Our multidisciplinary 
              team works closely together to ensure seamless collaboration and a 
              unified vision for your digital product.
            </p>
            <button className="start-project-btn">
              Start Project
            </button>
          </div>
        </div>

        {/* الخط الفاصل */}
        <div className="footer-divider"></div>

        {/* القسم الأوسط مع الروابط */}
        <div className="footer-middle">
          
          {/* عمود الشعار والمعلومات */}
          <div className="footer-column logo-column">
            <h3 className="footer-logo">Skyfall Enterprises</h3>
            <p className="company-description">
              We create innovative digital solutions that drive business growth 
              and deliver exceptional user experiences.
            </p>
            <div className="contact-info">
              <p>contact@skyfall.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>

          {/* عمود Quick Links */}
          <div className="footer-column">
            <h4 className="column-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>

          {/* عمود Services */}
          <div className="footer-column">
            <h4 className="column-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#web">Web Development</a></li>
              <li><a href="#mobile">Mobile Apps</a></li>
              <li><a href="#uiux">UI/UX Design</a></li>
              <li><a href="#branding">Branding</a></li>
              <li><a href="#marketing">Digital Marketing</a></li>
              <li><a href="#consulting">Consulting</a></li>
            </ul>
          </div>

          {/* عمود Legal */}
          <div className="footer-column">
            <h4 className="column-title">Legal</h4>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
              <li><a href="#security">Security</a></li>
            </ul>
          </div>

        </div>

        {/* الخط الفاصل */}
        <div className="footer-divider"></div>

        {/* القسم السفلي مع حقوق النشر */}
        <div className="footer-bottom">
          <div className="copyright">
            © 2024 Skyfall Enterprises. All rights reserved.
          </div>
          <div className="social-links">
            <a href="#linkedin" className="social-icon">LinkedIn</a>
            <a href="#twitter" className="social-icon">Twitter</a>
            <a href="#instagram" className="social-icon">Instagram</a>
            <a href="#facebook" className="social-icon">Facebook</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;