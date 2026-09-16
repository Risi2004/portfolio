import { GraduationCap, Award, BookOpen, CheckCircle, Cpu, Zap, Globe, Sparkles } from 'lucide-react';
import Card3D from '../3d/Card3D';
import { educationData } from '../../data/portfolioData';

export default function About() {
  const highlights = [
    {
      icon: <Cpu className="text-cyan-400" size={22} />,
      title: "Systems & Algorithms",
      desc: "Deep theoretical foundation in Data Structures, algorithmic optimization, and computational complexity (O(N) mindset).",
    },
    {
      icon: <Zap className="text-purple-400" size={22} />,
      title: "High-Performance Full Stack",
      desc: "Specialized in real-time WebSockets, microservices with Node/Express, and low-latency client state synchronization.",
    },
    {
      icon: <Globe className="text-emerald-400" size={22} />,
      title: "3D & Immersive Interfaces",
      desc: "Bridging the gap between raw backend horsepower and memorable, hardware-accelerated 3D WebGL experiences.",
    },
    {
      icon: <Sparkles className="text-amber-400" size={22} />,
      title: "Fast Adapter & Team Player",
      desc: "Thrives in fast-paced Agile environments, hackathon sprints, and open-source code collaboration.",
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">ABOUT ME</span>
          <h2 className="section-title">
            Engineering Systems <span className="gradient-text">That Scale</span>
          </h2>
          <p className="section-subtitle">
            An ambitious developer blending academic rigor with hands-on full-stack development.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Education & Academic Credentials */}
          <div className="about-col">
            <Card3D className="about-card education-highlight-card" maxTilt={10}>
              <div className="card-header-badge">
                <GraduationCap className="text-cyan-400" size={20} />
                <span>ACADEMIC FOUNDATION</span>
              </div>

              <h3 className="education-degree">{educationData.degree}</h3>
              <p className="education-school">{educationData.institution}</p>

              <div className="education-meta-row">
                <span className="meta-pill">
                  <strong>Period:</strong> {educationData.period}
                </span>
                <span className="meta-pill highlight">
                  <strong>GPA:</strong> {educationData.gpa}
                </span>
              </div>

              {/* Honors */}
              <div className="honors-block">
                <h4 className="block-subheading">
                  <Award size={16} className="text-purple-400" /> Honors & Awards
                </h4>
                <ul className="honors-list">
                  {educationData.honors.map((h, i) => (
                    <li key={i}>
                      <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relevant Coursework */}
              <div className="coursework-block">
                <h4 className="block-subheading">
                  <BookOpen size={16} className="text-cyan-400" /> Key Coursework
                </h4>
                <div className="coursework-tags">
                  {educationData.coursework.map((course, i) => (
                    <span key={i} className="course-chip">{course}</span>
                  ))}
                </div>
              </div>
            </Card3D>
          </div>

          {/* Right Column: Engineering Pillars */}
          <div className="about-col">
            <div className="highlights-grid">
              {highlights.map((item, idx) => (
                <Card3D key={idx} className="about-highlight-card" maxTilt={12} scale={1.03}>
                  <div className="highlight-icon-wrapper">
                    {item.icon}
                  </div>
                  <h4 className="highlight-title">{item.title}</h4>
                  <p className="highlight-desc">{item.desc}</p>
                </Card3D>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
