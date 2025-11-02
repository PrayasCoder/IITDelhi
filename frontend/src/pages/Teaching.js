import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaBook, FaGraduationCap } from 'react-icons/fa';
import { getTeaching } from '../services/api';
import './Teaching.css';

const Teaching = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await getTeaching();
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = filter === 'All' 
    ? courses 
    : courses.filter(course => course.level === filter);

  const levelColors = {
    'Undergraduate': '#0066cc',
    'Postgraduate': '#28a745',
    'PhD': '#dc3545'
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="teaching">
      <section className="teaching-hero">
        <div className="section-container">
          <h1 className="page-title">
            <FaChalkboardTeacher /> Teaching
          </h1>
          <p className="page-subtitle">
            Courses and academic instruction
          </p>
        </div>
      </section>

      <section className="teaching-content">
        <div className="section-container">
          <div className="filter-buttons">
            <button 
              className={filter === 'All' ? 'active' : ''}
              onClick={() => setFilter('All')}
            >
              All Courses
            </button>
            <button 
              className={filter === 'Undergraduate' ? 'active' : ''}
              onClick={() => setFilter('Undergraduate')}
            >
              Undergraduate
            </button>
            <button 
              className={filter === 'Postgraduate' ? 'active' : ''}
              onClick={() => setFilter('Postgraduate')}
            >
              Postgraduate
            </button>
            <button 
              className={filter === 'PhD' ? 'active' : ''}
              onClick={() => setFilter('PhD')}
            >
              PhD
            </button>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="no-courses">
              <FaBook size={60} />
              <p>No courses available. Check back later!</p>
            </div>
          ) : (
            <div className="courses-grid">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="course-card"
                >
                  <div className="course-header">
                    <div 
                      className="course-level"
                      style={{ backgroundColor: levelColors[course.level] || '#6c757d' }}
                    >
                      {course.level}
                    </div>
                    <div className="course-code">{course.courseCode}</div>
                  </div>

                  <h3 className="course-name">{course.courseName}</h3>

                  {course.semester && (
                    <p className="course-semester">
                      <FaGraduationCap /> {course.semester}
                    </p>
                  )}

                  {course.description && (
                    <p className="course-description">{course.description}</p>
                  )}

                  {course.syllabus && (
                    <div className="course-syllabus">
                      <strong>Syllabus:</strong>
                      <p>{course.syllabus}</p>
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

export default Teaching;

