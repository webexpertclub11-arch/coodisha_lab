import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Codisha Labs transformed our legacy backend into a lightning-fast distributed architecture. The team deployed our full platform in just 7 days with zero downtime.",
    author: "Jessica Lin",
    role: "VP of Engineering, Visionix",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    glow: "rgba(139, 92, 246, 0.4)"
  },
  {
    quote: "Finding elite engineering talent was our biggest bottleneck until we partnered with Codisha. Their architects deliver Silicon Valley quality code with unmatched dedication.",
    author: "David Vance",
    role: "Founder & CEO, PinSpace",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    glow: "rgba(251, 191, 36, 0.4)"
  },
  {
    quote: "The glassmorphism UI and seamless animations they built for our frontend increased our user retention by 40%. Absolutely world-class design engineering.",
    author: "Sarah Jenkins",
    role: "Head of Product, Nexus",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    glow: "rgba(16, 185, 129, 0.4)"
  },
  {
    quote: "We needed a complete overhaul of our cloud infrastructure. Codisha Labs delivered a scalable, secure, and incredibly fast solution ahead of schedule.",
    author: "Marcus Chen",
    role: "CTO, DataFlow Inc.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    glow: "rgba(56, 189, 248, 0.4)"
  }
];

// Duplicate the array to create a seamless infinite loop
const trackItems = [...testimonials, ...testimonials];

const Testimonials = () => {
  return (
    <section style={{ padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Decorative ambient blobs for glassmorphism refraction */}
      <div style={{
        position: 'absolute',
        top: '40%',
        left: '15%',
        width: '500px',
        height: '500px',
        background: 'rgba(148, 163, 184, 0.4)', // Slightly stronger to be visible through transparent glass
        filter: 'blur(90px)',
        zIndex: 0,
        pointerEvents: 'none',
        borderRadius: '50%'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '15%',
        width: '450px',
        height: '450px',
        background: 'rgba(71, 85, 105, 0.35)', // Slightly stronger
        filter: 'blur(90px)',
        zIndex: 0,
        pointerEvents: 'none',
        borderRadius: '50%'
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Client Trust</span>
          <h2 className="section-title">Loved by High-Growth Teams</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Hear directly from the technology leaders who rely on Codisha Labs to engineer their mission-critical products.
          </p>
        </div>
        
        {/* Marquee Track Container */}
        <div style={{ overflow: 'hidden', padding: '1rem 0' }}>
          <style>{`
            @keyframes testimonialMarquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-50% - 1.25rem)); } /* 1.25rem is half of the 2.5rem gap */
            }
            .testimonial-track {
              display: flex;
              gap: 2.5rem;
              width: max-content;
              animation: testimonialMarquee 35s linear infinite;
            }
            .testimonial-track:hover {
              animation-play-state: paused;
            }
          `}</style>
          
          <div className="testimonial-track">
            {trackItems.map((item, idx) => (
              <motion.div 
                key={idx} 
                style={{
                  width: '420px', // Fixed width for marquee
                  flexShrink: 0,
                  background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.25) 0%, rgba(15, 23, 42, 0.35) 100%)', // More transparent
                  backdropFilter: 'blur(32px)', // Stronger blur to compensate for transparency
                  WebkitBackdropFilter: 'blur(32px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '2.5rem', // More curveness
                  boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.2), 0 0 0 1px rgba(255,255,255,0.05) inset',
                  padding: '2.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: '0 30px 60px -15px rgba(15, 23, 42, 0.6), 0 0 0 1px rgba(255,255,255,0.15) inset' 
                }}
              >
                {/* Subtle top inner glow line for premium feel */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)'
                }} />

                <div>
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="#FBBF24" color="#FBBF24" />
                    ))}
                  </div>
                  <p style={{
                    fontSize: '1.1rem',
                    lineHeight: '1.7',
                    color: 'rgba(255, 255, 255, 0.9)',
                    marginBottom: '2.5rem',
                    fontStyle: 'italic',
                    fontWeight: '300'
                  }}>
                    "{item.quote}"
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: `0 0 20px ${item.glow}`
                  }}>
                    <img src={item.avatar} alt={item.author} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: '600', color: '#FFFFFF' }}>{item.author}</h4>
                    <span style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.85rem' }}>{item.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
