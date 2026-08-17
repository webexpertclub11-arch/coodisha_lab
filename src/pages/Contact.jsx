import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-badge">Get in Touch</span>
          <h1>Let's Engineer Something Extraordinary</h1>
          <p>
            Have a project in mind or need a dedicated engineering squad? Reach out to us and receive a scoped proposal within 24 hours.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 0 6rem 0' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}>
            {/* Contact Form */}
            <motion.div
              className="glass-card"
              style={{ padding: '2.5rem' }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <CheckCircle2 size={56} color="#34D399" style={{ margin: '0 auto 1.5rem' }} />
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '0.8rem' }}>
                    Request Received!
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '1rem', lineHeight: '1.6' }}>
                    Our engineering lead will review your project details and get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '1.8rem', color: '#FFFFFF' }}>
                    Start a Conversation
                  </h3>

                  <div style={{ marginBottom: '1.4rem' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: '#E2E8F0',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Vance"
                      style={{
                        width: '100%',
                        padding: '0.85rem 1.1rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: 'var(--radius-md)',
                        color: '#FFFFFF',
                        fontSize: '0.95rem',
                        fontFamily: 'var(--font-sans)',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '1.4rem' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: '#E2E8F0',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      style={{
                        width: '100%',
                        padding: '0.85rem 1.1rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: 'var(--radius-md)',
                        color: '#FFFFFF',
                        fontSize: '0.95rem',
                        fontFamily: 'var(--font-sans)',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '1.8rem' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: '#E2E8F0',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      Project Scope & Timeline
                    </label>
                    <textarea
                      rows="4"
                      required
                      placeholder="Tell us what you're building (e.g., custom AI dashboard, full-stack MVP, 7-day deployment)..."
                      style={{
                        width: '100%',
                        padding: '0.85rem 1.1rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: 'var(--radius-md)',
                        color: '#FFFFFF',
                        fontSize: '0.95rem',
                        fontFamily: 'var(--font-sans)',
                        resize: 'vertical',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-pill-glow"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      padding: '0.9rem 1.5rem',
                      fontSize: '1rem'
                    }}
                  >
                    <Send size={16} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Details Column */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '1.8rem', color: '#FFFFFF' }}>
                Direct Channels
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { icon: <MapPin size={20} color="#A78BFA" />, label: 'Headquarters', value: 'Bhubaneswar, Odisha, India' },
                  { icon: <Mail size={20} color="#F472B6" />, label: 'Email Inquiry', value: 'hello@codishalabs.com' },
                  { icon: <Phone size={20} color="#60A5FA" />, label: 'Direct Line', value: '+91 98765 43210' },
                ].map((item, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '1.2rem 1.5rem', display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '46px',
                      height: '46px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      flexShrink: 0,
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: '#94A3B8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
                        {item.label}
                      </div>
                      <div style={{ color: '#FFFFFF', fontWeight: '600', fontSize: '0.98rem' }}>
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card" style={{
                marginTop: '2rem',
                padding: '1.8rem',
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(20, 20, 42, 0.6) 100%)',
                border: '1px solid rgba(139, 92, 246, 0.3)',
              }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.5rem', color: '#C4B5FD' }}>
                  ⚡ Guaranteed 24-Hour Turnaround
                </h4>
                <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.6' }}>
                  Every inquiry is reviewed directly by our Principal Architect. Most engagements kick off within 3 to 7 business days.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
