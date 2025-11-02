import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFlask, FaCalendar, FaUsers, FaDollarSign } from 'react-icons/fa';
import { getResearch } from '../services/api';
import './Research.css';

const Research = () => {
  const [research, setResearch] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchResearch();
  }, []);

  const fetchResearch = async () => {
    try {
      const response = await getResearch();
      setResearch(response.data);
    } catch (error) {
      console.error('Error fetching research:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredResearch = filter === 'All' 
    ? research 
    : research.filter(project => project.status === filter);

  const statusColors = {
    'Ongoing': '#0066cc',
    'Completed': '#28a745',
    'Future': '#ffc107'
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="research">
      <section className="research-hero">
        <div className="section-container">
          <h1 className="page-title">Research Projects</h1>
          <p className="page-subtitle">
            Exploring cutting-edge research in Computer Science and Engineering
          </p>
        </div>
      </section>

      <section className="research-content">
        <div className="section-container">
          <div className="filter-buttons">
            <button 
              className={filter === 'All' ? 'active' : ''}
              onClick={() => setFilter('All')}
            >
              All Projects
            </button>
            <button 
              className={filter === 'Ongoing' ? 'active' : ''}
              onClick={() => setFilter('Ongoing')}
            >
              Ongoing
            </button>
            <button 
              className={filter === 'Completed' ? 'active' : ''}
              onClick={() => setFilter('Completed')}
            >
              Completed
            </button>
            <button 
              className={filter === 'Future' ? 'active' : ''}
              onClick={() => setFilter('Future')}
            >
              Future
            </button>
          </div>

          {filteredResearch.length === 0 ? (
            <div className="no-research">
              <FaFlask size={60} />
              <p>No research projects found. Check back later!</p>
            </div>
          ) : (
            <div className="research-grid">
              {filteredResearch.map((project, index) => (
                <motion.div
                  key={project._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="research-card"
                >
                  <div className="research-header">
                    <div 
                      className="status-badge"
                      style={{ backgroundColor: statusColors[project.status] }}
                    >
                      {project.status}
                    </div>
                    <h3>{project.title}</h3>
                  </div>

                  <p className="research-description">{project.description}</p>

                  <div className="research-details">
                    {project.funding && (
                      <div className="detail-item">
                        <FaDollarSign /> <span>{project.funding}</span>
                      </div>
                    )}
                    {project.duration && (
                      <div className="detail-item">
                        <FaCalendar /> <span>{project.duration}</span>
                      </div>
                    )}
                    {project.collaborators && project.collaborators.length > 0 && (
                      <div className="detail-item">
                        <FaUsers /> <span>{project.collaborators.length} Collaborators</span>
                      </div>
                    )}
                  </div>

                  {project.keywords && project.keywords.length > 0 && (
                    <div className="research-keywords">
                      {project.keywords.map((keyword, idx) => (
                        <span key={idx} className="keyword-tag">{keyword}</span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Research;

