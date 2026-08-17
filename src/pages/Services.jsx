import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Cloud, Smartphone, Brain, Shield, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const allServices = [
  {
    icon: <Layout size={28} color="#A78BFA" />,
    title: 'Full-Stack Web Ecosystems',
    description: 'High-performance responsive web applications built with React, Next.js, and modern TypeScript frameworks.',
    tags: ['React.js', 'Next.js', 'Vue.js', 'Tailwind CSS'],
  },
  {
    icon: <Server size={28} color="#60A5FA" />,
    title: 'Back-End & Microservices Engineering',
    description: 'Scalable distributed architectures designed for high concurrency, low latency, and enterprise data security.',
    tags: ['Node.js', 'Python', 'Go', 'REST & GraphQL'],
  },
  {
    icon: <Cloud size={28} color="#34D399" />,
    title: 'Cloud Infrastructure & DevOps Automation',
    description: 'Serverless deployment pipelines, containerization, and 24/7 automated monitoring for 99.99% availability.',
    tags: ['AWS', 'Vercel', 'Docker', 'Kubernetes'],
  },
  {
    icon: <Smartphone size={28} color="#F472B6" />,
    title: 'Cross-Platform Mobile Apps',
    description: 'Sleek, fluid iOS and Android mobile experiences engineered with React Native and native module integrations.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
  },
  {
    icon: <Brain size={28} color="#C084FC" />,
    title: 'AI, LLM & Machine Learning Integrations',
    description: 'Autonomous AI agents, enterprise RAG pipelines, fine-tuned LLMs, and computer vision systems.',
    tags: ['OpenAI', 'LangChain', 'PyTorch', 'Vector DBs'],
  },
  {
    icon: <Shield size={28} color="#FBBF24" />,
    title: 'Custom CRM / ERP Operational Portals',
    description: 'Bespoke dashboards and business automation suites tailored precisely to your company workflows.',
    tags: ['Custom Dashboards', 'Workflow Automation', 'Telemetry'],
  },
];

const ServicesPage = () => {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-badge">Solutions Suite</span>
          <h1>Engineered For Maximum Scale</h1>
          <p>
            From venture-backed startups to global enterprises, we build mission-critical digital ecosystems deployed with relentless speed.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 0 6rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.8rem'
          }}>
            {allServices.map((service, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{ padding: '2.2rem' }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem',
                  marginBottom: '1.2rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '52px',
                    height: '52px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}>
                    {service.icon}
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FFFFFF' }}>
                    {service.title}
                  </h3>
                </div>
                <p style={{
                  color: '#94A3B8',
                  lineHeight: '1.7',
                  marginBottom: '1.5rem',
                  fontSize: '0.95rem',
                  minHeight: '65px'
                }}>
                  {service.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {service.tags.map((tag, i) => (
                    <span key={i} style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: '#CBD5E1',
                      padding: '0.3rem 0.8rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8rem',
                      fontWeight: '500',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link to="/contact" className="btn-pill-glow" style={{ padding: '0.85rem 2.2rem', fontSize: '1rem' }}>
              <span>Kickstart Your Project</span>
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
