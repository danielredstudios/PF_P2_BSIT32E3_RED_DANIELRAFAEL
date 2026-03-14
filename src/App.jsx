import React, { useState, useEffect, useRef, useCallback } from 'react';
import { studentData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import './index.css';

function App() {
  const [particles, setParticles] = useState([]);
  const particleId = useRef(0);
  const cursorGlowRef = useRef(null);
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
        cursorGlowRef.current.style.opacity = '1';
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const spawnParticles = useCallback((e) => {
    const x = e.clientX;
    const y = e.clientY;

    const newParticles = Array.from({ length: 8 }, () => {
      particleId.current += 1;
      return {
        id: particleId.current,
        x, y,
        angle: Math.random() * 360,
        distance: 40 + Math.random() * 60,
        size: 3 + Math.random() * 5,
        duration: 500 + Math.random() * 400,
        hue: 230 + Math.random() * 80,
      };
    });

    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.includes(p)));
    }, 1000);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const studentInfo = studentData;

  return (
    <div className="portfolio-app" onClick={spawnParticles}>
      {/* Background Animated Elements */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>
      <div className="global-cursor-glow" ref={cursorGlowRef}></div>

      {/* Floating Sparkles */}
      <div className="sparkle sparkle-1"></div>
      <div className="sparkle sparkle-2"></div>
      <div className="sparkle sparkle-3"></div>
      <div className="sparkle sparkle-4"></div>
      <div className="sparkle sparkle-5"></div>

      {/* Click Particles */}
      {particles.map(p => (
        <span
          key={p.id}
          className="click-particle"
          style={{
            position: 'fixed',
            pointerEvents: 'none',
            zIndex: 50,
            borderRadius: '50%',
            left: 0, top: 0,
            width: p.size, height: p.size,
            background: `hsl(${p.hue}, 80%, 70%)`,
            boxShadow: `0 0 8px hsl(${p.hue}, 80%, 60%)`,
            transform: `translate(${p.x}px, ${p.y}px)`,
            '--angle': `${p.angle}deg`,
            '--distance': `${p.distance}px`,
            animation: `burstOut ${p.duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`
          }}
        />
      ))}

      <Navbar studentInfo={studentInfo} scrollToSection={scrollToSection} />

      <main className="custom-scrollbar" style={{ height:'100vh', overflowY:'auto', width:'100%', scrollBehavior:'smooth' }}>
        <Hero studentInfo={studentInfo} />
        <About studentInfo={studentInfo} />
        <Skills studentInfo={studentInfo} />
        <Projects studentInfo={studentInfo} />
      </main>
    </div>
  );
}

export default App;
