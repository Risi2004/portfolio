import { useState } from 'react';
import { 
  Code, FileCode, Box, Palette, Layers, Server, Radio, 
  Terminal, Cpu, Database, Zap, Container, GitBranch, 
  Cloud, Settings, Binary, Network, CheckCircle 
} from 'lucide-react';
import Card3D from '../3d/Card3D';
import { skillsData } from '../../data/portfolioData';

const iconMap = {
  Code, FileCode, Box, Palette, Layers, Server, Radio,
  Terminal, Cpu, Database, Zap, Container, GitBranch,
  Cloud, Settings, Binary, Network, CheckCircle,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all'
    ? skillsData.items
    : skillsData.items.filter(item => item.category === activeCategory);

  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">TECHNICAL MATRIX</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Proficiencies</span>
          </h2>
          <p className="section-subtitle">
            Battle-tested technical stack honed through extensive academic projects, internships, and open-source contributions.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="category-filter-bar">
          {skillsData.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`category-pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Code;

            return (
              <Card3D key={index} className="skill-3d-card" maxTilt={14} scale={1.04}>
                <div className="skill-card-inner">
                  <div className="skill-card-top">
                    <div className="skill-icon-box">
                      <IconComponent size={20} className="text-cyan-400" />
                    </div>
                    <span className="skill-highlight-badge">{skill.highlight}</span>
                  </div>

                  <h3 className="skill-name">{skill.name}</h3>

                  {/* Proficiency Bar */}
                  <div className="skill-meter-area">
                    <div className="meter-label-row">
                      <span>Proficiency</span>
                      <span className="meter-val">{skill.level}%</span>
                    </div>
                    <div className="meter-bar-track">
                      <div 
                        className="meter-bar-fill" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
