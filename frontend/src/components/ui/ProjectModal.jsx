import { useEffect } from 'react';
import { X, ExternalLink, Layers, Zap, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-area">
            <span className="modal-badge">{project.category} • {project.date}</span>
            <h3 className="modal-title">{project.title}</h3>
            <p className="modal-tagline">{project.tagline}</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Media Preview */}
        <div className="modal-image-wrapper">
          <img src={project.image} alt={project.title} className="modal-image" />
          <div className="modal-image-overlay" />
        </div>

        {/* Metrics Grid */}
        <div className="modal-metrics-grid">
          {project.metrics?.map((m, idx) => (
            <div key={idx} className="modal-metric-card">
              <span className="metric-label">{m.label}</span>
              <span className="metric-value">{m.value}</span>
            </div>
          ))}
        </div>

        {/* Body Content */}
        <div className="modal-body">
          <div className="modal-section">
            <h4 className="modal-section-title">
              <Zap size={18} className="text-cyan-400" /> System Architecture & Highlights
            </h4>
            <p className="modal-summary">{project.summary}</p>
            <ul className="modal-architecture-list">
              {project.architecture?.map((point, index) => (
                <li key={index} className="architecture-item">
                  <CheckCircle2 size={16} className="text-purple-400 shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Layers size={18} className="text-purple-400" /> Technologies & Tools
            </h4>
            <div className="modal-tags">
              {project.tags?.map((tag, i) => (
                <span key={i} className="tech-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="modal-footer">
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-secondary"
          >
            <GithubIcon size={16} /> View Source Code
          </a>
          <a 
            href={project.demo} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary"
          >
            <ExternalLink size={16} /> Live Application
          </a>
        </div>
      </div>
    </div>
  );
}
