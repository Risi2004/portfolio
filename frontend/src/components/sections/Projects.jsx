import { useState } from 'react';
import { ExternalLink, ArrowUpRight, Sparkles, Zap } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import Card3D from '../3d/Card3D';
import { projectsData } from '../../data/portfolioData';

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Systems' },
    { id: 'Full-Stack / AI', label: 'AI & Full-Stack' },
    { id: 'Backend / Systems', label: 'Distributed Systems' },
    { id: 'Full-Stack / Cloud', label: 'Cloud & Media' },
    { id: 'Full-Stack', label: 'Real-time Web' },
  ];

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">PRODUCTION WORK</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Engineering Projects</span>
          </h2>
          <p className="section-subtitle">
            Engineered with modern full-stack architectures, high concurrency, and measurable performance impact.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="category-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`category-pill-btn ${filter === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <Card3D key={project.id} className="project-3d-card" maxTilt={10} scale={1.02}>
              <div className="project-card-inner">
                {/* Image Header with Hover Action Overlay */}
                <div className="project-img-box" onClick={() => onSelectProject(project)}>
                  <img src={project.image} alt={project.title} className="project-thumbnail" />
                  <div className="project-img-overlay">
                    <span className="view-case-study-btn">
                      <Zap size={15} /> Inspect Architecture
                    </span>
                  </div>
                  {project.featured && (
                    <span className="featured-ribbon">
                      <Sparkles size={12} /> Featured
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="project-content-body">
                  <div className="project-meta-top">
                    <span className="project-category">{project.category}</span>
                    <span className="project-year">{project.date}</span>
                  </div>

                  <h3 
                    className="project-title-clickable"
                    onClick={() => onSelectProject(project)}
                  >
                    {project.title}
                  </h3>
                  <p className="project-tagline-text">{project.tagline}</p>

                  {/* Key Metrics Chips */}
                  <div className="project-metrics-row">
                    {project.metrics?.map((m, i) => (
                      <div key={i} className="metric-chip">
                        <span className="metric-chip-label">{m.label}:</span>
                        <span className="metric-chip-val">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="project-tags-list">
                    {project.tags.slice(0, 4).map((tag, i) => (
                      <span key={i} className="tech-badge">{tag}</span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="tech-badge more">+{project.tags.length - 4}</span>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="project-card-actions">
                    <button 
                      onClick={() => onSelectProject(project)} 
                      className="btn-details-link"
                    >
                      Case Study <ArrowUpRight size={15} />
                    </button>

                    <div className="project-links-right">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="icon-link-btn"
                        title="GitHub Repository"
                      >
                        <GithubIcon size={17} />
                      </a>
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="icon-link-btn"
                        title="Live Demo"
                      >
                        <ExternalLink size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
