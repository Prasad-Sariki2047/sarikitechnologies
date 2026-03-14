import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Radar, ShieldCheck, Workflow } from 'lucide-react';
import BrandMark from '@/components/BrandMark';

const About = () => {
  const pillars = [
    { icon: Bot, label: 'Applied AI', description: 'Automation that remains understandable, reviewable, and useful to real teams.' },
    { icon: Radar, label: 'Signal Clarity', description: 'Interfaces that surface what matters instead of flooding operators with noise.' },
    { icon: Workflow, label: 'Operational Design', description: 'Workflows engineered for field constraints, public systems, and service delivery.' },
    { icon: ShieldCheck, label: 'Trust By Design', description: 'Governance, privacy, and resilience built into the system layer from the start.' }
  ];

  const values = [
    {
      title: 'Clarity',
      description: 'Complex systems should still feel navigable, calm, and readable.'
    },
    {
      title: 'Reliability',
      description: 'Every layer should help teams trust the signal and act with confidence.'
    },
    {
      title: 'Human Oversight',
      description: 'AI should support judgment, not replace accountability.'
    },
    {
      title: 'Future Readiness',
      description: 'The brand looks ahead because the systems are built to keep evolving.'
    }
  ];

  return (
    <section className="brand-section py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="brand-kicker">About</p>
          <h2 className="brand-heading mt-4 text-4xl font-bold md:text-5xl">
            About Sariki Technologies
          </h2>
          <p className="brand-copy mx-auto mt-5 max-w-3xl text-lg">
            The brand is approachable on purpose: a friendly face outside, disciplined systems inside.
          </p>
        </motion.div>

        <div className="mb-20 grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="brand-panel rounded-[2rem] p-8"
          >
            <div className="flex flex-col items-start gap-6">
              <BrandMark size="xl" />
              <div>
                <p className="brand-kicker">Brand Signal</p>
                <h3 className="brand-heading mt-4 text-3xl font-bold">
                  A robotics identity that stays warm, not cold.
                </h3>
              </div>
              <p className="brand-copy text-lg leading-8">
                The cyan and orange palette creates a sharp future-tech impression without drifting into generic neon SaaS territory. The mascot gives the company a memorable face, while the dark foundation keeps the presentation credible.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-400/15 bg-[#071223] px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/80">Primary Colors</p>
                  <p className="mt-2 text-sm text-slate-200">Black, deep navy, electric cyan, and signal orange.</p>
                </div>
                <div className="rounded-2xl border border-orange-400/15 bg-[#071223] px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-200/80">Tone</p>
                  <p className="mt-2 text-sm text-slate-200">Approachable interface. Serious engineering underneath.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="brand-heading text-3xl font-bold">
              Transforming signals into decisions people can trust
            </h3>
            <p className="brand-copy text-lg leading-8">
              Sariki Technologies focuses on the layer between data generation and action. That means collection, interpretation, workflow intelligence, and the interfaces teams rely on when timing matters.
            </p>
            <p className="brand-copy text-lg leading-8">
              The logo already points in the right direction: robotic, optimistic, and distinctive. The website now reinforces that identity with a more disciplined visual system and less stock-template language.
            </p>
            <p className="brand-copy text-lg leading-8">
              The result is a brand that can speak to institutions, operators, and innovation teams at the same time without feeling generic.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 grid gap-8 md:grid-cols-4"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="brand-panel rounded-[2rem] p-8"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(45,220,255,0.18),rgba(45,220,255,0.04))]">
                <pillar.icon className="h-8 w-8 text-cyan-200" />
              </div>
              <div className="brand-heading mt-6 text-2xl font-bold">{pillar.label}</div>
              <div className="brand-copy mt-3 leading-7">{pillar.description}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h3 className="brand-heading text-3xl font-bold">What defines the brand</h3>
          <p className="brand-copy mx-auto mt-4 max-w-2xl text-lg">
            These are the qualities the interface should keep expressing as more pages evolve.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="brand-panel rounded-[2rem] p-6 transition-all duration-300"
            >
              <h4 className="brand-heading text-xl font-bold">{value.title}</h4>
              <p className="brand-copy mt-4 leading-7">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
