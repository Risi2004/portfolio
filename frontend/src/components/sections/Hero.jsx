import { ArrowRight, FileText, Code2, Database, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import Card3D from '../3d/Card3D';
import { personalData } from '../../data/portfolioData';
import myImage from '../../assets/image/my-image.png';

export default function Hero({ onOpenResume, onOpenHire }) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        {/* Left Side: Content & CTAs */}
        <div className="hero-content">
          {/* Status Badge */}
          <div className="status-pill-badge">
            <span className="dot animate-pulse"></span>
            <span className="status-text">{personalData.status}</span>
          </div>

          {/* Name & Title */}
          <h1 className="hero-name">
            <span className="hero-greeting">Hi, I'm</span>{' '}
            <span className="gradient-text hero-highlight">{personalData.name} {personalData.surname}</span>
          </h1>

          <p className="hero-role-headline">
            {personalData.role} <span className="text-cyan-400 font-normal">|</span> {personalData.subRole}
          </p>

          <p className="hero-description">
            {personalData.bio}
          </p>

          {/* Quick Technology Chips */}
          <div className="hero-tech-chips">
            <span className="tech-chip"><Code2 size={13} className="text-cyan-400" /> React 19 / TypeScript</span>
            <span className="tech-chip"><Database size={13} className="text-purple-400" /> Node.js / PostgreSQL</span>
            <span className="tech-chip"><ShieldCheck size={13} className="text-emerald-400" /> Distributed Systems</span>
          </div>

          {/* Action Buttons */}
          <div className="hero-cta-group">
            <button onClick={onOpenHire} className="btn btn-primary glow-effect">
              <Sparkles size={16} />
              <span>Hire Me (Internship)</span>
            </button>

            <a href="#projects" className="btn btn-secondary">
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>

            <button onClick={onOpenResume} className="btn btn-outline-cyber">
              <FileText size={16} />
              <span>Interactive Resume</span>
            </button>
          </div>
        </div>

        {/* Right Side: 3D Developer Portrait Showcase */}
        <div className="hero-visual-wrapper">
          <Card3D className="hero-portrait-3d-card" maxTilt={14} scale={1.03}>
            <div className="hero-portrait-frame">
              {/* Ambient Glowing Backlight Rings */}
              <div className="hero-portrait-glow-ring ring-cyan"></div>
              <div className="hero-portrait-glow-ring ring-purple"></div>

              {/* Developer Image */}
              <div className="hero-image-wrapper">
                <img 
                  src={myImage} 
                  alt={`${personalData.name} ${personalData.surname}`} 
                  className="hero-developer-img"
                  onError={(e) => {
                    // Fallback to public/profile.png if my-image.png has issue
                    e.target.src = '/profile.png';
                  }}
                />
                <div className="hero-image-vignette"></div>
              </div>

              {/* 3D Floating Cyber HUD Badges */}
              <div className="floating-hud-badge top-left">
                <span className="hud-label">STATUS</span>
                <span className="hud-val text-emerald-400 flex-center gap-1">
                  <CheckCircle2 size={12} /> OPEN TO WORK
                </span>
              </div>

              <div className="floating-hud-badge top-right">
                <span className="hud-label">FPS</span>
                <span className="hud-val text-cyan-400">60 // V-SYNC</span>
              </div>

              <div className="floating-hud-badge bottom-left">
                <span className="hud-label">SPECIALIZATION</span>
                <span className="hud-val text-purple-400">FULL-STACK & SYSTEMS</span>
              </div>

              <div className="floating-hud-badge bottom-right">
                <span className="hud-label">DEV_ID</span>
                <span className="hud-val text-cyan-400">RISIKESAN // 2026</span>
              </div>
            </div>
          </Card3D>
        </div>
      </div>

      {/* Impact Stats Grid - Rendered in 3D perspective cards */}
      <div className="hero-stats-wrapper">
        <div className="hero-stats-grid">
          {personalData.stats.map((stat, idx) => (
            <Card3D key={idx} className="stat-card" maxTilt={8} scale={1.03}>
              <div className="stat-card-inner">
                <span className="stat-value gradient-text">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
                <span className="stat-detail">{stat.detail}</span>
              </div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
