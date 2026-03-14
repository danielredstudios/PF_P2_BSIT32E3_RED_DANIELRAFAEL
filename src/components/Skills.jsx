import React from 'react';
import { FaCode, FaPaintBrush } from 'react-icons/fa';

const Skills = ({ studentInfo }) => {
  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag tag-blue">My Arsenal</span>
          <h2 className="section-title">Skills & Expertise</h2>
        </div>

        <div className="skills-grid">
          <div className="glass-panel reveal-on-scroll delay-100" style={{ padding: '32px' }}>
            <div className="skill-header">
              <div className="skill-icon-wrap skill-icon-indigo"><FaCode /></div>
              <div className="skill-heading">Technical Skills</div>
            </div>
            <div className="skills-list">
              {studentInfo.skills.map(skill => (
                <div key={skill.name}>
                  <div className="skill-row-top">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-pct">{skill.level}%</span>
                  </div>
                  <div className="skill-track">
                    <div className="skill-bar" style={{ '--target-width': `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel design-panel reveal-on-scroll delay-200">
            <div className="design-watermark">UX</div>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div className="skill-icon-wrap skill-icon-purple" style={{ marginBottom: '24px' }}>
                <FaPaintBrush />
              </div>
              <div className="design-title">Design Philosophy</div>
              <p className="design-text">
                I believe in creating interfaces that are not just visually stunning, but functionally intuitive.
                Every pixel should serve a purpose, and every interaction should feel like magic.
              </p>
              <div className="design-tags">
                {['Minimalism', 'Motion', 'Accessibility'].map(tag => (
                  <span key={tag} className="design-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
