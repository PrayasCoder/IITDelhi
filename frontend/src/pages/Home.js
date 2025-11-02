import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaGraduationCap, FaBook, FaChalkboardTeacher, FaEnvelope } from 'react-icons/fa';
import { getProfile } from '../services/api';
import './Home.css';

const Home = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickLinks = [
    { icon: <FaGraduationCap />, title: 'About', path: '/about', desc: 'Learn more about my background' },
    { icon: <FaBook />, title: 'Research', path: '/research', desc: 'Explore my research projects' },
    { icon: <FaChalkboardTeacher />, title: 'Teaching', path: '/teaching', desc: 'View courses I teach' },
    { icon: <FaEnvelope />, title: 'Contact', path: '/contact', desc: 'Get in touch with me' }
  ];

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <div className="hero-text">
              <h1 className="hero-title">
                {profile?.name || 'Dr. Professor Name'}
              </h1>
              <h2 className="hero-subtitle">
                {profile?.title || 'Associate Professor'}
              </h2>
              <p className="hero-department">
                {profile?.department || 'Computer Science and Engineering'}
              </p>
              <p className="hero-institution">
                {profile?.institution || 'Indian Institute of Technology Delhi'}
              </p>
              <div className="hero-buttons">
                <Link to="/about" className="btn btn-primary">
                  Learn More
                  <FaArrowRight style={{ marginLeft: '8px' }} />
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Contact Me
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research Interests */}
      {profile?.researchInterests && profile.researchInterests.length > 0 && (
        <section className="interests">
          <div className="section-container">
            <h2 className="section-title">Research Interests</h2>
            <div className="interests-grid">
              {profile.researchInterests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="interest-card"
                >
                  {interest}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quick Links */}
      <section className="quick-links">
        <div className="section-container">
          <h2 className="section-title">Quick Navigation</h2>
          <div className="links-grid">
            {quickLinks.map((link, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link to={link.path} className="quick-link-card">
                  <div className="quick-link-icon">{link.icon}</div>
                  <h3>{link.title}</h3>
                  <p>{link.desc}</p>
                  <FaArrowRight className="quick-link-arrow" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

