import { Mail, ArrowUp, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { personalData } from '../../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="portfolio-footer">
      <div className="footer-inner">
        {/* Top Info Row */}
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-bracket">&lt;</span>
              <span className="logo-initials">RJ</span>
              <span className="logo-bracket">/&gt;</span>
              <span className="footer-name">{personalData.name} {personalData.surname}</span>
            </div>
            <p className="footer-tagline">
              Engineering high-concurrency systems & realistic 3D interfaces for modern web ecosystems.
            </p>
            <div className="footer-status-pill">
              <span className="dot animate-pulse"></span>
              <span>AVAILABLE FOR INTERNSHIPS</span>
            </div>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-nav-list">
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Connect</h4>
              <div className="footer-social-links">
                <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="footer-social-btn" title="GitHub">
                  <GithubIcon size={18} />
                  <span>GitHub</span>
                </a>
                <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-btn" title="LinkedIn">
                  <LinkedinIcon size={18} />
                  <span>LinkedIn</span>
                </a>
                <a href={`mailto:${personalData.email}`} className="footer-social-btn" title="Email">
                  <Mail size={18} />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-copy">
            <p>© {new Date().getFullYear()} {personalData.name} {personalData.surname}. Crafted with React 19 & Three.js.</p>
          </div>

          <div className="footer-action-right">
            <span className="footer-uptime">
              <Sparkles size={14} className="text-cyan-400" />
              <span>PORTFOLIO // v2.5</span>
            </span>
            <button onClick={scrollToTop} className="scroll-top-btn" aria-label="Scroll back to top" title="Back to top">
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
