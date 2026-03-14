import React from 'react';
import { FaLaptopCode } from 'react-icons/fa';

const About = ({ studentInfo }) => {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag tag-purple">About Me</span>
          <h2 className="section-title">Who am I?</h2>
        </div>

        <div className="about-grid">
          <div className="glass-panel reveal-on-scroll delay-100" style={{ padding: '32px' }}>
            <p className="about-bio">{studentInfo.bio}</p>
            <div className="info-grid">
              <div className="info-card">
                <span className="info-label">Gender</span>
                <span className="info-value">{studentInfo.gender}</span>
              </div>
              <div className="info-card">
                <span className="info-label">Section</span>
                <span className="info-value">{studentInfo.section}</span>
              </div>
              <div className="info-card wide">
                <span className="info-label">Hobbies</span>
                <span className="info-value">{studentInfo.hobbies.join(" · ")}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }} className="reveal-on-scroll delay-200">
            <div className="glass-panel id-card" style={{ padding: '24px' }}>
              <div className="id-header">
                <div className="id-icon-wrap"><FaLaptopCode /></div>
                <div>
                  <div className="id-title">Student ID</div>
                  <div className="id-subtitle">{studentInfo.subject}</div>
                </div>
              </div>
              <div>
                <span className="info-label">Student No</span>
                <div className="id-number">{studentInfo.studentNo}</div>
              </div>
              <div className="fun-fact-box">
                <div className="fun-fact-label">Fun Fact</div>
                <div className="fun-fact-text">{studentInfo.funFact}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
