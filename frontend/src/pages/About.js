import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGraduationCap, FaGoogle, FaLinkedin } from 'react-icons/fa';
import { getProfile, getEducation } from '../services/api';
import './About.css';

const About = () => {
  const [profile, setProfile] = useState(null);
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, educationRes] = await Promise.all([
        getProfile(),
        getEducation()
      ]);
      setProfile(profileRes.data);
      setEducation(educationRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="about">
      <section className="about-hero">
        <div className="section-container">
          <div className="about-content">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="about-image"
            >
              <div className="profile-image-placeholder">
                {profile?.name?.charAt(0) || 'P'}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="about-text"
            >
              <h1>{profile?.name || 'Dr. Professor Name'}</h1>
              <h2>{profile?.title || 'Associate Professor'}</h2>
              <p className="department">{profile?.department}</p>
              <p className="institution">{profile?.institution}</p>

              <div className="contact-info">
                {profile?.email && (
                  <p><FaEnvelope /> {profile.email}</p>
                )}
                {profile?.phone && (
                  <p><FaPhone /> {profile.phone}</p>
                )}
                {profile?.office && (
                  <p><FaMapMarkerAlt /> {profile.office}</p>
                )}
              </div>

              <div className="social-links">
                {profile?.socialLinks?.googleScholar && (
                  <a href={profile.socialLinks.googleScholar} target="_blank" rel="noopener noreferrer">
                    <FaGoogle /> Google Scholar
                  </a>
                )}
                {profile?.socialLinks?.linkedin && (
                  <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <FaLinkedin /> LinkedIn
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="about-bio">
        <div className="section-container">
          <h2 className="section-title">Biography</h2>
          <div className="bio-content">
            <p>{profile?.bio || 'No biography available.'}</p>
          </div>
        </div>
      </section>

      {profile?.researchInterests && profile.researchInterests.length > 0 && (
        <section className="research-interests">
          <div className="section-container">
            <h2 className="section-title">Research Interests</h2>
            <div className="interests-list">
              {profile.researchInterests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="interest-item"
                >
                  {interest}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="education-section">
          <div className="section-container">
            <h2 className="section-title">
              <FaGraduationCap /> Education
            </h2>
            <div className="education-timeline">
              {education.map((edu, index) => (
                <motion.div
                  key={edu._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="education-item"
                >
                  <div className="education-year">{edu.year}</div>
                  <div className="education-content">
                    <h3>{edu.degree}</h3>
                    <p className="education-institution">{edu.institution}</p>
                    {edu.field && <p className="education-field">{edu.field}</p>}
                    {edu.description && <p className="education-desc">{edu.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default About;

