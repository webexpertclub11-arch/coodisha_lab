import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent, useSpring } from 'framer-motion';
import { Target, Zap, ShieldCheck, Rocket } from 'lucide-react';

const steps = [
  {
    title: 'Discovery & Blueprint',
    desc: 'We map system architectures, define tech stacks, and align on KPIs in a 48-hour discovery sprint.',
    icon: <Target size={24} />,
    color: '#8B5CF6'
  },
  {
    title: 'Rapid Engineering',
    desc: 'Senior squads build full-stack interfaces, APIs, and scalable DB schemas with daily progress commits.',
    icon: <Zap size={24} />,
    color: '#EC4899'
  },
  {
    title: 'Testing & Hardening',
    desc: 'Rigorous end-to-end security audits, automated stress testing, and performance optimization.',
    icon: <ShieldCheck size={24} />,
    color: '#F59E0B'
  },
  {
    title: 'Production Go-Live',
    desc: 'Instant cloud deployment with CI/CD automation, monitoring telemetry, and guaranteed SLAs.',
    icon: <Rocket size={24} />,
    color: '#10B981'
  },
];

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Add buttery smooth spring physics to the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const progressIndex = useTransform(smoothProgress, [0, 1], [0, 3.99]);

  useMotionValueEvent(progressIndex, "change", (latest) => {
    setActiveStep(Math.floor(latest));
  });

  return (
    <section
      ref={targetRef}
      style={{
        height: '400vh',
        position: 'relative',
        padding: 0,          /* Override global section padding — sticky layout manages its own spacing */
        backgroundColor: 'var(--bg-card-alt)'
      }}
    >
      <div style={{
        position: 'sticky',
        top: '80px', // Account for header
        height: 'calc(100vh - 80px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div className="section-badge">
              <span>Our Process</span>
            </div>
            <h2 className="section-title" style={{ margin: 0, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Practical Results for <br /> Daily Operations
            </h2>
          </div>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '2rem',
            alignItems: 'center'
          }}>
            {/* Left Side: Interactive Mockup Display */}
            <div style={{
              flex: '1 1 400px',
              height: 'min(500px, 50vh)', // Scales down on smaller screens
              backgroundColor: 'var(--bg-main)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-card)',
              overflow: 'hidden',
              position: 'relative'
            }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep}
                  src={
                    activeStep === 0 ? "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" :
                      activeStep === 1 ? "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80" :
                        activeStep === 2 ? "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" :
                          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
                  }
                  alt={steps[activeStep].title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>

              {/* Overlay Gradient for aesthetics */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '50%',
                background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                pointerEvents: 'none'
              }} />

              <div style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '1.5rem',
                color: '#FFFFFF'
              }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.3rem', color: steps[activeStep].color }}>
                  Step 0{activeStep + 1}
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                  {steps[activeStep].title}
                </div>
              </div>
            </div>

            {/* Right Side: Interactive List */}
            <div style={{
              flex: '1 1 400px',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem' // tighter spacing
            }}>
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={false}
                    animate={{
                      backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                      boxShadow: isActive ? 'var(--shadow-card)' : 'none',
                      borderColor: isActive ? 'var(--border-subtle)' : 'transparent',
                      opacity: isActive ? 1 : 0.4,
                      x: isActive ? 10 : 0,
                      scale: isActive ? 1.02 : 1
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      padding: 'clamp(0.8rem, 2vw, 1.2rem)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid transparent',
                    }}
                  >
                    <motion.div
                      animate={{
                        backgroundColor: isActive ? step.color : 'var(--bg-accent-light)',
                        color: isActive ? '#FFFFFF' : 'var(--color-text-secondary)',
                        scale: isActive ? 1.1 : 1
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      style={{
                        width: '40px', // slightly smaller icon box
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? step.color : 'var(--bg-accent-light)',
                        color: isActive ? '#FFFFFF' : 'var(--color-text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                      {step.icon}
                    </motion.div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-text-primary)' }}>
                        {step.title}
                      </h3>
                      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
