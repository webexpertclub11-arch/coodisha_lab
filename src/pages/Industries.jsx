import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, HeartPulse, Truck, GraduationCap, ShoppingCart, Sprout } from 'lucide-react';

const industries = [
  {
    icon: <Landmark size={30} color="#A78BFA" />,
    title: 'FinTech & Banking',
    description: 'High-throughput payment processors, KYC pipelines, multi-currency wallets, and compliance automation.',
  },
  {
    icon: <HeartPulse size={30} color="#F472B6" />,
    title: 'Healthcare & Telemedicine',
    description: 'HIPAA-compliant patient portals, real-time video consults, and AI-assisted diagnostic triaging.',
  },
  {
    icon: <Truck size={30} color="#FBBF24" />,
    title: 'Logistics & Supply Chain',
    description: 'Telemetry dashboards, autonomous route optimization, and live warehouse inventory automation.',
  },
  {
    icon: <GraduationCap size={30} color="#60A5FA" />,
    title: 'EdTech & Learning',
    description: 'Adaptive learning platforms, low-latency live classrooms, and AI-powered personalized tutoring.',
  },
  {
    icon: <ShoppingCart size={30} color="#EC4899" />,
    title: 'D2C & E-Commerce',
    description: 'Headless storefront architectures, real-time recommendation engines, and high-conversion checkouts.',
  },
  {
    icon: <Sprout size={30} color="#34D399" />,
    title: 'AgriTech & IoT',
    description: 'Connected IoT sensor dashboards, crop health analysis, and decentralized ag-marketplaces.',
  },
];

const IndustriesPage = () => {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-badge">Domain Mastery</span>
          <h1>Industries We Empower</h1>
          <p>
            Tailored engineering solutions built specifically for your domain's regulatory, performance, and scaling demands.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 0 6rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.8rem'
          }}>
            {industries.map((industry, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{ padding: '2.5rem 2rem', textAlign: 'center' }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '60px',
                  height: '60px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  marginBottom: '1.5rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)'
                }}>
                  {industry.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.8rem', color: '#FFFFFF' }}>
                  {industry.title}
                </h3>
                <p style={{ color: '#94A3B8', lineHeight: '1.7', fontSize: '0.95rem' }}>
                  {industry.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustriesPage;
