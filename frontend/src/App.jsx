import { useState, useEffect, useRef } from 'react';
import './App.css';

// Glitch and Decryption effect component for interactive text
function DecryptText({ text, speed = 30, delay = 0, triggerOnHover = false }) {
  const [displayVal, setDisplayVal] = useState(text);
  const [isHovered, setIsHovered] = useState(false);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_@#$+=*&%';
  const intervalRef = useRef(null);

  const startDecryption = () => {
    let iteration = 0;
    clearInterval(intervalRef.current);
    
    intervalRef.current = setInterval(() => {
      setDisplayVal(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
      }
      iteration += 1 / 3;
    }, speed);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      startDecryption();
    }, delay);

    return () => {
      clearTimeout(timer);
      clearInterval(intervalRef.current);
    };
  }, [text, delay]);

  // Restart decryption on hover if enabled
  useEffect(() => {
    if (triggerOnHover && isHovered) {
      startDecryption();
    }
  }, [isHovered, triggerOnHover]);

  return (
    <span 
      className="decrypt-text"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {displayVal}
    </span>
  );
}

// Interactive module block representing a section of the upcoming portfolio
function HudModule({ num, title, status, progressVal }) {
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(progressVal);

  useEffect(() => {
    let interval;
    if (hovered && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + Math.floor(Math.random() * 3) + 1;
        });
      }, 80);
    }
    return () => clearInterval(interval);
  }, [hovered, progress]);

  return (
    <div 
      className={`hud-module ${hovered ? 'active' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="module-header">
        <span className="module-num">{num}</span>
        <span className="module-title">
          <DecryptText text={title} triggerOnHover={true} speed={25} />
        </span>
      </div>
      
      <div className="module-footer">
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="module-status">
          {progress === 100 ? 'DECRYPTED' : `${status} ${progress}%`}
        </span>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle cursor tracking for glowing elements
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Theme Sync
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);


  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="container">
      {/* Interactive Floating/Tracking Lights */}
      <div 
        className="aura aura-1" 
        style={{ 
          transform: `translate3d(${mousePos.x - 200}px, ${mousePos.y - 200}px, 0)`,
        }}
      ></div>
      <div 
        className="aura aura-2"
        style={{ 
          transform: `translate3d(${window.innerWidth - mousePos.x - 200}px, ${window.innerHeight - mousePos.y - 200}px, 0)`,
        }}
      ></div>

      {/* Header Utilities */}
      <header className="site-header">
        <div className="logo-badge">
          <span className="dot animate-pulse"></span>
          <span className="console-code">SYS_ONLINE // v0.1</span>
        </div>
        
        <button 
          onClick={toggleTheme} 
          className="theme-toggle" 
          aria-label="Toggle visual theme"
          id="theme-toggler"
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" className="icon-sun">
              <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.01c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="icon-moon">
              <path d="M12.3 22c5.96 0 10.7-4.78 10.7-10.7 0-4.04-2.22-7.56-5.5-9.35-.43-.24-.96.11-.91.6.64 5.9-3.75 11.23-9.75 11.23-2.06 0-3.99-.64-5.6-1.74-.42-.29-.98.08-.88.58 1.63 8.16 8.86 14.38 17.54 14.38z" />
            </svg>
          )}
        </button>
      </header>

      {/* Main Glass HUD Panel */}
      <main className="main-hud">
        {/* Name Title Block */}
        <section className="title-block">
          <h1 className="main-title" id="developer-name">
            <DecryptText text="RISIKESAN" speed={40} delay={300} />
          </h1>
          <p className="subtitle">
            <span className="accent-text">&lt;</span> CREATING DIGITAL EXPERIENCES <span className="accent-text">/&gt;</span>
          </p>
        </section>

        {/* Coming Soon status */}
        <div className="status-badge">
          <span className="glitch-status">LAUNCHING SOON</span>
        </div>

        {/* System decryption items */}
        <section className="modules-grid" aria-label="Portfolio Modules Decryption Status">
          <HudModule num="01" title="PROJECT SHOWCASE" status="DECRYPTING" progressVal={65} />
          <HudModule num="02" title="TECHNICAL MATRIX" status="PRE-LOADING" progressVal={38} />
          <HudModule num="03" title="INTERACTIVE LAB" status="DORMANT" progressVal={12} />
          <HudModule num="04" title="BIOGRAPHY REPOSIT" status="SECURED" progressVal={0} />
        </section>
      </main>

      {/* Footer Node Connections */}
      <footer className="site-footer">
        <div className="footer-links">
          <a href="https://github.com/Risi2004" target="_blank" rel="noopener noreferrer" className="footer-link">
            <span>GITHUB</span>
          </a>
          <a href="https://www.linkedin.com/in/jegatheesan-risikesan-mernstack-react-nodejs-expressjs-mongodb-html-css-tailwindcss/" target="_blank" rel="noopener noreferrer" className="footer-link">
            <span>LINKEDIN</span>
          </a>
          <a href="mailto:jegatheesan.risikesan@gmail.com" className="footer-link">
            <span>EMAIL</span>
          </a>
        </div>
        <p className="copyright-info">© {new Date().getFullYear()} RISIKESAN. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}

export default App;
