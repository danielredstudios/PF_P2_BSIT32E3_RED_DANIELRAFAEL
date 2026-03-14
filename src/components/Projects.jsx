import React from 'react';
import { FaCode } from 'react-icons/fa';

const Projects = ({ studentInfo }) => {
  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag tag-green">Portfolio</span>
          <h2 className="section-title">Featured Work</h2>
        </div>

        <div className="projects-grid">
          {studentInfo.projects.map((project, idx) => (
            <div key={idx} className={`glass-panel project-card reveal-on-scroll delay-${(idx % 3 + 1) * 100}`}>
              <div className="project-preview">
                <div className="project-preview-grid"></div>
                <div className="project-icon-wrap"><FaCode /></div>
              </div>
              <div className="project-title">{project.title}</div>
              <div className="project-desc">{project.description}</div>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
