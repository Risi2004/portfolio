import { useState, useEffect } from 'react';
import { 
  X, Download, Printer, ExternalLink, Mail, MapPin, Phone, 
  GraduationCap, Briefcase, Code, Award, FileText, BookOpen 
} from 'lucide-react';
import { 
  personalData, educationData, projectsData, experienceData, 
  certificationsData 
} from '../../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const [viewMode, setViewMode] = useState('interactive'); // 'interactive' or 'pdf'

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container resume-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Controls Bar */}
        <div className="resume-controls-bar">
          <div className="resume-view-toggles">
            <button 
              onClick={() => setViewMode('interactive')}
              className={`view-mode-btn ${viewMode === 'interactive' ? 'active' : ''}`}
            >
              <FileText size={15} /> Interactive Web CV
            </button>
            <button 
              onClick={() => setViewMode('pdf')}
              className={`view-mode-btn ${viewMode === 'pdf' ? 'active' : ''}`}
            >
              <ExternalLink size={15} /> Embedded Official PDF
            </button>
          </div>

          <div className="resume-btn-group">
            <a 
              href={personalData.resumeUrl} 
              download="Jegatheesan_Risikesan_CV.pdf"
              className="btn-icon-action primary" 
              title="Download Official PDF CV"
            >
              <Download size={16} /> Download CV
            </a>
            <a 
              href={personalData.resumeUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-icon-action" 
              title="Open PDF Document"
            >
              <ExternalLink size={15} /> View PDF
            </a>
            <button onClick={handlePrint} className="btn-icon-action" title="Print Resume">
              <Printer size={16} /> Print
            </button>
            <button onClick={onClose} className="modal-close-btn" aria-label="Close resume modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Mode 1: Embedded PDF Viewer */}
        {viewMode === 'pdf' && (
          <div className="resume-pdf-frame-wrapper">
            <iframe
              src={`${personalData.resumeUrl}#toolbar=1&navpanes=0`}
              title="Jegatheesan Risikesan CV PDF"
              className="resume-pdf-iframe"
            />
          </div>
        )}

        {/* Mode 2: Interactive Formatted Web CV (Matches exact PDF layout) */}
        {viewMode === 'interactive' && (
          <div className="resume-paper" id="printable-resume">
            {/* Header */}
            <header className="resume-header text-center">
              <h1 className="resume-name">{personalData.fullName.toUpperCase()}</h1>
              <p className="resume-target-role">{personalData.role.toUpperCase()}</p>
              <div className="resume-contact-row justify-center">
                <span><Phone size={13} /> {personalData.phone}</span>
                <span><Mail size={13} /> {personalData.email}</span>
                <span><MapPin size={13} /> {personalData.location}</span>
              </div>
              <div className="resume-contact-row justify-center mt-1">
                <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ExternalLink size={11} />
                </a>
                <span>•</span>
                <a href={personalData.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ExternalLink size={11} />
                </a>
                <span>•</span>
                <a href="#hero" onClick={onClose}>
                  Portfolio <ExternalLink size={11} />
                </a>
              </div>
            </header>

            <hr className="resume-divider" />

            {/* Professional Profile */}
            <section className="resume-section">
              <h2 className="resume-section-heading">PROFESSIONAL PROFILE</h2>
              <p className="resume-profile-text">{personalData.bio}</p>
            </section>

            {/* Education */}
            <section className="resume-section">
              <h2 className="resume-section-heading">
                <GraduationCap size={16} /> EDUCATION
              </h2>
              {/* SLIIT */}
              <div className="resume-item mb-3">
                <div className="resume-item-top">
                  <span className="resume-institution">{educationData.institution} | {educationData.location}</span>
                  <span className="resume-period">{educationData.period}</span>
                </div>
                <div className="resume-item-sub">
                  <span className="resume-degree font-semibold">{educationData.degree}</span>
                </div>
                <ul className="resume-bullet-list">
                  <li>Current Standing: {educationData.standing}</li>
                  <li><strong>Current CGPA: {educationData.gpa}</strong></li>
                </ul>
              </div>

              {/* St. Peter's College */}
              <div className="resume-item">
                <div className="resume-item-top">
                  <span className="resume-institution">{educationData.secondary.institution} | {educationData.secondary.location}</span>
                  <span className="resume-period">{educationData.secondary.period}</span>
                </div>
                <ul className="resume-bullet-list">
                  <li>{educationData.secondary.ol}</li>
                  <li>{educationData.secondary.al}</li>
                </ul>
              </div>
            </section>

            {/* Projects */}
            <section className="resume-section">
              <h2 className="resume-section-heading">
                <Code size={16} /> PROJECTS
              </h2>
              {projectsData.map((proj) => (
                <div key={proj.id} className="resume-item mb-3">
                  <div className="resume-item-top">
                    <span className="resume-project-name font-bold">{proj.title}</span>
                    <span className="resume-period">{proj.date}</span>
                  </div>
                  <div className="resume-stack-line">
                    <strong>Technologies:</strong> {proj.tags.join(', ')}
                  </div>
                  <ul className="resume-bullet-list mt-1">
                    {proj.architecture.map((arch, aIdx) => (
                      <li key={aIdx}>{arch}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Technical Skills */}
            <section className="resume-section">
              <h2 className="resume-section-heading">
                <BookOpen size={16} /> TECHNICAL SKILLS
              </h2>
              <div className="resume-skills-list">
                <p><strong>Languages:</strong> JavaScript, Java, Python, HTML, CSS</p>
                <p><strong>Frameworks & Libraries:</strong> React.js, Node.js, Express.js</p>
                <p><strong>Mobile Development:</strong> React Native, Expo Router</p>
                <p><strong>Databases:</strong> MongoDB, MS SQL Server, PostgreSQL</p>
                <p><strong>AI & Automation:</strong> RAG (Retrieval Augmented Generation), Groq API, Gemini API</p>
                <p><strong>Tools:</strong> Git, GitHub, Figma, VS Code, Antigravity IDE, Cursor IDE</p>
                <p><strong>Cloud:</strong> Vercel, Render, AWS (S3 Bucket), Cloudflare R2 (Object Storage)</p>
              </div>
            </section>

            {/* Achievements in 4 Bullet Points */}
            <section className="resume-section">
              <h2 className="resume-section-heading">
                <Award size={16} /> ACHIEVEMENTS
              </h2>
              <div className="resume-achievements-block">
                <p className="font-semibold text-slate-800" style={{ marginBottom: '0.4rem' }}>
                  SLIIT Dean’s List for Academic Excellence: Consecutively recognized across multiple academic semesters for maintaining top-tier performance:
                </p>
                <ul className="resume-bullet-list">
                  {educationData.deanList.map((sem, sIdx) => (
                    <li key={sIdx}>
                      <strong>{sem.semester}:</strong> GPA {sem.gpa}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Certifications */}
            <section className="resume-section">
              <h2 className="resume-section-heading">CERTIFICATIONS</h2>
              <ul className="resume-bullet-list">
                {certificationsData.map((cert, cIdx) => (
                  <li key={cIdx}>
                    <strong>{cert.issuer}</strong> - {cert.name}
                  </li>
                ))}
              </ul>
            </section>

            {/* Leadership & Volunteering */}
            <section className="resume-section">
              <h2 className="resume-section-heading">
                <Briefcase size={16} /> LEADERSHIP & VOLUNTEERING
              </h2>
              {experienceData.map((exp, idx) => (
                <div key={idx} className="resume-item mb-2">
                  <div className="resume-item-top">
                    <span className="font-bold">{exp.role} | {exp.company}</span>
                    <span className="resume-period">{exp.period}</span>
                  </div>
                  <ul className="resume-bullet-list mt-1">
                    {exp.description.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
