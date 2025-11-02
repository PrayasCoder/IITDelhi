import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaExternalLinkAlt, FaFilter } from 'react-icons/fa';
import { getPublications } from '../services/api';
import './Publications.css';

const Publications = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPublications();
  }, []);

  const fetchPublications = async () => {
    try {
      const response = await getPublications();
      setPublications(response.data);
    } catch (error) {
      console.error('Error fetching publications:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPublications = publications.filter(pub => {
    const matchesFilter = filter === 'All' || pub.type === filter;
    const matchesSearch = 
      pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (pub.journal && pub.journal.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const typeColors = {
    'Journal': '#0066cc',
    'Conference': '#28a745',
    'Book': '#ffc107',
    'Book Chapter': '#17a2b8',
    'Patent': '#dc3545',
    'Other': '#6c757d'
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="publications">
      <section className="publications-hero">
        <div className="section-container">
          <h1 className="page-title">Publications</h1>
          <p className="page-subtitle">
            Research contributions and academic publications
          </p>
        </div>
      </section>

      <section className="publications-content">
        <div className="section-container">
          <div className="publications-controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search publications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-buttons">
              <button 
                className={filter === 'All' ? 'active' : ''}
                onClick={() => setFilter('All')}
              >
                All
              </button>
              <button 
                className={filter === 'Journal' ? 'active' : ''}
                onClick={() => setFilter('Journal')}
              >
                Journal
              </button>
              <button 
                className={filter === 'Conference' ? 'active' : ''}
                onClick={() => setFilter('Conference')}
              >
                Conference
              </button>
              <button 
                className={filter === 'Book' ? 'active' : ''}
                onClick={() => setFilter('Book')}
              >
                Book
              </button>
            </div>
          </div>

          {filteredPublications.length === 0 ? (
            <div className="no-publications">
              <FaFileAlt size={60} />
              <p>No publications found matching your criteria.</p>
            </div>
          ) : (
            <div className="publications-list">
              {filteredPublications.map((pub, index) => (
                <motion.div
                  key={pub._id || index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="publication-card"
                >
                  <div className="publication-header">
                    <div 
                      className="publication-type"
                      style={{ backgroundColor: typeColors[pub.type] || '#6c757d' }}
                    >
                      {pub.type}
                    </div>
                    <div className="publication-year">{pub.year}</div>
                  </div>

                  <h3 className="publication-title">{pub.title}</h3>
                  
                  <p className="publication-authors">{pub.authors}</p>

                  {pub.journal && (
                    <p className="publication-journal">
                      <strong>{pub.journal}</strong>
                      {pub.volume && `, Vol. ${pub.volume}`}
                      {pub.pages && `, pp. ${pub.pages}`}
                    </p>
                  )}

                  {pub.citation && (
                    <p className="publication-citation">{pub.citation}</p>
                  )}

                  <div className="publication-footer">
                    {pub.doi && (
                      <a 
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="doi-link"
                      >
                        DOI: {pub.doi}
                      </a>
                    )}
                    {pub.link && (
                      <a 
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="external-link"
                      >
                        View <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Publications;

