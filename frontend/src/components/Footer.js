import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGoogle } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Contact Information</h3>
          <div className="footer-contact">
            <p><FaEnvelope /> professor@iitd.ac.in</p>
            <p><FaPhone /> +91-11-2659-XXXX</p>
            <p><FaMapMarkerAlt /> IIT Delhi, Hauz Khas, New Delhi - 110016</p>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <div className="footer-links">
            <a href="/about">About</a>
            <a href="/research">Research</a>
            <a href="/publications">Publications</a>
            <a href="/teaching">Teaching</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Follow</h3>
          <div className="footer-social">
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="#" aria-label="Google Scholar"><FaGoogle /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} IIT Delhi. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

