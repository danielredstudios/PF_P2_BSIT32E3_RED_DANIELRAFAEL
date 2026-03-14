import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { FiDownload } from 'react-icons/fi';

const Hero = ({ studentInfo }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const mainContainer = document.querySelector('main');
    if (!mainContainer) return;

    const handleScroll = (e) => {
      setScrollY(e.target.scrollTop);
    };

    mainContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => mainContainer.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax calculations
  // Parallax calculations
  const leftStyle = { 
    transform: `translateX(${-scrollY * 1.8}px) translateY(${scrollY * 0.1}px)`,
    opacity: Math.max(1 - scrollY / 500, 0),
    transition: 'transform 0.1s ease-out, opacity 0.1s ease-out'
  };
  
  const rightStyle = { 
    transform: `translateX(${scrollY * 1.8}px) translateY(${scrollY * 0.1}px)`,
    opacity: Math.max(1 - scrollY / 500, 0),
    transition: 'transform 0.1s ease-out, opacity 0.1s ease-out'
  };

  const photoStyle = {
    transform: `translate(-50%, calc(-50% + ${scrollY * 0.15}px)) scale(${1 + scrollY * 0.0008})`,
    transition: 'transform 0.1s ease-out'
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow" style={{ transform: `translate(-50%, -50%) translateY(${scrollY * 0.2}px)` }}></div>

      <div className="hero-grid">
        <div className="hero-grid-left" style={leftStyle}>
          <p className="hero-label">Hello, I'm</p>
          <h1 className="hero-name">Daniel<br/>Red</h1>
        </div>

        <div className="hero-grid-photo" style={photoStyle}>
          <img src="/image/Image.png" alt={studentInfo.name} className="hero-center-photo" />
        </div>

        <div className="hero-grid-right" style={rightStyle}>
          <p className="hero-label">Creative</p>
          <h2 className="hero-role">Web<br/><span className="hero-role-gradient">Developer</span></h2>
        </div>
      </div>

      <div className="hero-socials">
        <a href={studentInfo.socials.github} className="social-icon-sm"><FaGithub /></a>
        <a href={studentInfo.socials.linkedin} className="social-icon-sm"><FaLinkedin /></a>
        <a href={studentInfo.socials.twitter} className="social-icon-sm"><FaTwitter /></a>
        <a href={studentInfo.socials.email} className="social-icon-sm"><FaEnvelope /></a>
      </div>

      <div className="hero-resume">
        <button className="resume-btn">Resume <FiDownload /></button>
      </div>
    </section>
  );
};

export default Hero;
