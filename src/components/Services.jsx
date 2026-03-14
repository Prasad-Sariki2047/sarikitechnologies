import React from 'react';
import { motion } from 'framer-motion';
import { Database, BarChart3, BrainCircuit, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: Database,
      badge: 'Collect',
      title: 'Data Collection & Processing',
      description: 'Bring structured and unstructured information into a dependable operational pipeline.',
      link: '/services/data-collection'
    },
    {
      icon: BarChart3,
      badge: 'Visualize',
      title: 'Analytics & Visualization',
      description: 'Build interfaces that turn complexity into decisions, not just charts on a screen.',
      link: '/services/analytics-visualization'
    },
    {
      icon: BrainCircuit,
      badge: 'Predict',
      title: 'AI-Powered Insights',
      description: 'Use machine intelligence where it sharpens response time, prioritization, and planning.',
      link: '/services/ai-powered-insights'
    },
    {
      icon: ShieldCheck,
      badge: 'Govern',
      title: 'Data Governance',
      description: 'Protect trust with clean structures, policy controls, auditability, and secure workflows.',
      link: '/services/data-governance'
    }
  ];

  return (
    <section id="services" className="brand-section py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="brand-kicker">Services</p>
          <h2 className="brand-heading mt-4 text-4xl font-bold md:text-5xl">
            Systems built to sense, explain, and act.
          </h2>
          <p className="brand-copy mx-auto mt-5 max-w-3xl text-lg">
            Each service area is designed to move from raw signals to usable action without losing trust, speed, or control.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="brand-panel flex flex-col rounded-[2rem] p-8 text-left transition-all duration-300 hover:-translate-y-1"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-200/80">
                {service.badge}
              </span>
              <div className="mt-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(45,220,255,0.18),rgba(45,220,255,0.04))]">
                <service.icon className="h-8 w-8 text-cyan-200" />
              </div>
              <h3 className="brand-heading mt-6 text-2xl font-bold">{service.title}</h3>
              <p className="brand-copy mt-4 flex-grow text-base leading-7">{service.description}</p>
              <Link to={service.link} className="mt-8 w-full">
                <Button className="w-full rounded-full border border-cyan-300/20 bg-transparent font-display text-sm uppercase tracking-[0.16em] text-cyan-100 transition-colors hover:bg-cyan-400/10">
                  Open Brief
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
