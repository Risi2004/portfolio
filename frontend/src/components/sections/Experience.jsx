import { Briefcase, Trophy, Users, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import Card3D from '../3d/Card3D';
import { experienceData } from '../../data/portfolioData';

export default function Experience() {
  const getIcon = (type) => {
    switch (type) {
      case 'Internship':
        return <Briefcase size={18} className="text-cyan-400" />;
      case 'Award':
        return <Trophy size={18} className="text-amber-400" />;
      case 'Leadership':
        return <Users size={18} className="text-purple-400" />;
      default:
        return <Briefcase size={18} className="text-cyan-400" />;
    }
  };

  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">TRACK RECORD</span>
          <h2 className="section-title">
            Experience & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Demonstrated engineering leadership, software delivery in Agile teams, and competitive problem solving.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="experience-timeline">
          <div className="timeline-central-line" />

          {experienceData.map((exp, idx) => (
            <div key={idx} className={`timeline-node ${idx % 2 === 0 ? 'left' : 'right'}`}>
              {/* Central Marker */}
              <div className="timeline-marker">
                {getIcon(exp.type)}
              </div>

              {/* Card */}
              <div className="timeline-content-wrapper">
                <Card3D className="timeline-3d-card" maxTilt={8} scale={1.02}>
                  <div className="timeline-card-inner">
                    <div className="timeline-card-header">
                      <div>
                        <span className={`timeline-type-pill ${exp.type.toLowerCase()}`}>
                          {exp.type}
                        </span>
                        <h3 className="timeline-role-title">{exp.role}</h3>
                        <p className="timeline-company-name">{exp.company}</p>
                      </div>

                      <div className="timeline-meta-box">
                        <span className="timeline-meta-item">
                          <Calendar size={13} /> {exp.period}
                        </span>
                        <span className="timeline-meta-item">
                          <MapPin size={13} /> {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="timeline-bullets">
                      {exp.description.map((bullet, bIdx) => (
                        <li key={bIdx} className="timeline-bullet-item">
                          <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skill Tags */}
                    <div className="timeline-skills">
                      {exp.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="timeline-skill-chip">{skill}</span>
                      ))}
                    </div>
                  </div>
                </Card3D>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
