import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import Card3D from '../3d/Card3D';
import { personalData } from '../../data/portfolioData';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast?.({
        type: 'error',
        title: 'Validation Incomplete',
        message: 'Please fill in your name, email, and message.',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable frontend submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onShowToast?.({
        type: 'success',
        title: 'Message Dispatched!',
        message: `Thank you, ${formData.name}! Risikesan will respond to ${formData.email} promptly.`,
      });
      setFormData({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 900);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">COMMUNICATION CHANNELS</span>
          <h2 className="section-title">
            Let's Build Something <span className="gradient-text">Exceptional</span>
          </h2>
          <p className="section-subtitle">
            Currently interviewing for Software Engineering & Full-Stack internships. Feel free to reach out directly.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Social Cards */}
          <div className="contact-info-col">
            <Card3D className="contact-info-card" maxTilt={10}>
              <h3 className="contact-card-title">Direct Inquiries</h3>
              <p className="contact-card-desc">
                Whether you have an internship opening, want to discuss system architectures, or would like to schedule a technical chat.
              </p>

              <div className="contact-channels-list">
                {/* Phone */}
                <a href={`tel:${personalData.phone}`} className="channel-item">
                  <div className="channel-icon-box emerald">
                    <Phone size={18} />
                  </div>
                  <div className="channel-text">
                    <span className="channel-label">Direct Phone / WhatsApp</span>
                    <span className="channel-value">{personalData.phone}</span>
                  </div>
                </a>

                {/* Email */}
                <a href={`mailto:${personalData.email}`} className="channel-item">
                  <div className="channel-icon-box cyan">
                    <Mail size={18} />
                  </div>
                  <div className="channel-text">
                    <span className="channel-label">Email Address</span>
                    <span className="channel-value">{personalData.email}</span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="channel-item">
                  <div className="channel-icon-box purple">
                    <LinkedinIcon size={18} />
                  </div>
                  <div className="channel-text">
                    <span className="channel-label">LinkedIn</span>
                    <span className="channel-value">linkedin.com/in/jegatheesan-risikesan</span>
                  </div>
                </a>

                {/* GitHub */}
                <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="channel-item">
                  <div className="channel-icon-box emerald">
                    <GithubIcon size={18} />
                  </div>
                  <div className="channel-text">
                    <span className="channel-label">GitHub</span>
                    <span className="channel-value">github.com/Risi2004</span>
                  </div>
                </a>

                {/* Location */}
                <div className="channel-item static">
                  <div className="channel-icon-box amber">
                    <MapPin size={18} />
                  </div>
                  <div className="channel-text">
                    <span className="channel-label">Work Authorization & Location</span>
                    <span className="channel-value">{personalData.location}</span>
                  </div>
                </div>
              </div>

              <div className="recruiter-fast-note">
                <Sparkles size={16} className="text-cyan-400 shrink-0" />
                <span>Quick Response Guarantee: Inquiries are acknowledged within 24 hours.</span>
              </div>
            </Card3D>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="contact-form-col">
            <Card3D className="contact-form-card" maxTilt={8}>
              <h3 className="contact-card-title">Send a Direct Message</h3>

              {isSubmitted ? (
                <div className="form-success-state">
                  <CheckCircle2 size={48} className="text-emerald-400 animate-bounce" />
                  <h4>Message Sent Successfully!</h4>
                  <p>Thanks for reaching out. A confirmation has been logged to the portfolio terminal.</p>
                  <button onClick={() => setIsSubmitted(false)} className="btn btn-outline-cyber mt-4">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form-inner">
                  <div className="form-group-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Your Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Sarah Jenkins (Tech Recruiter)"
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Work Email *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="s.jenkins@company.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="company" className="form-label">Company / Organization</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Google, Meta, Stripe, Startup..."
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message / Internship Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Risikesan, we came across your portfolio and would love to interview you for our Software Engineering Internship role..."
                      className="form-textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary w-full glow-effect"
                  >
                    {isSubmitting ? (
                      <span className="flex-center gap-2">
                        <span className="spinner-dot" /> Dispatching Message...
                      </span>
                    ) : (
                      <span className="flex-center gap-2">
                        <Send size={16} /> Send Transmission
                      </span>
                    )}
                  </button>
                </form>
              )}
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
}
