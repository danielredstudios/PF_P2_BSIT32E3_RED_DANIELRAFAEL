import React from 'react';

const Navbar = ({ studentInfo, scrollToSection }) => {
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <a href="#home" className="nav-logo">Daniel Red</a>
        <div className="nav-links">
          <button onClick={() => scrollToSection('about')}>About Us</button>
          <button onClick={() => scrollToSection('projects')}>Projects</button>
          <button onClick={() => scrollToSection('skills')}>Contact</button>
        </div>
        <div className="nav-spacer"></div>
      </div>
    </nav>
  );
};

export default Navbar;
