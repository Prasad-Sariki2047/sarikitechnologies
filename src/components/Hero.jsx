import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import BrandMark from '@/components/BrandMark';

const Hero = () => {
  const scrollToSection = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const signalCards = [
    { label: 'Signal Coverage', value: '24/7', tone: 'text-cyan-300' },
    { label: 'Decision Loops', value: 'AI + Human', tone: 'text-orange-300' },
    { label: 'Deployment Style', value: 'Field Ready', tone: 'text-cyan-100' },
  ];

  return (
    <section className="brand-section relative overflow-hidden pt-28">
      <div className="brand-grid absolute inset-0 opacity-60" />
      <div className="absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute bottom-[-6rem] right-[-4rem] h-64 w-64 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <span className="brand-kicker">Look Into The Future</span>
            <h1 className="brand-heading mt-5 text-5xl font-bold leading-[0.95] md:text-7xl">
              Friendly AI.
              <br />
              Serious delivery.
            </h1>
            <p className="brand-copy mt-6 max-w-2xl text-lg leading-8 md:text-xl">
              Sariki Technologies builds applied AI, data systems, and decision-support tools for public
              platforms, education, operations, and field teams that need clarity fast.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/8 px-4 py-2 text-sm font-semibold text-cyan-100">
                Data Intelligence
              </span>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/8 px-4 py-2 text-sm font-semibold text-cyan-100">
                GovTech Systems
              </span>
              <span className="rounded-full border border-orange-400/20 bg-orange-400/8 px-4 py-2 text-sm font-semibold text-orange-100">
                Automation With Oversight
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button
                onClick={() => scrollToSection('#contact')}
                size="lg"
                className="rounded-full border border-orange-300/40 bg-[#ffa62b] px-8 py-6 font-display text-sm uppercase tracking-[0.18em] text-slate-950 shadow-[0_16px_40px_rgba(255,166,43,0.18)] transition-all duration-300 hover:bg-[#ffb94d]"
              >
                Talk To Sariki
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('#services')}
                className="rounded-full border-cyan-300/30 bg-transparent px-8 py-6 font-display text-sm uppercase tracking-[0.18em] text-cyan-100 hover:bg-cyan-400/10"
              >
                Explore Solutions
              </Button>
            </motion.div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {signalCards.map((card) => (
                <div key={card.label} className="brand-panel rounded-3xl p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{card.label}</p>
                  <p className={`mt-3 font-display text-2xl font-bold ${card.tone}`}>{card.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="brand-panel relative rounded-[2rem] p-6 sm:p-8"
          >
            <div className="absolute right-6 top-6 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex flex-col items-center text-center">
              <BrandMark size="xl" />
              <span className="mt-5 rounded-full border border-orange-300/20 bg-orange-300/8 px-4 py-2 font-display text-xs uppercase tracking-[0.26em] text-orange-200">
                Future Interface
              </span>
              <h2 className="brand-heading mt-6 text-3xl font-bold">Sariki Signal Core</h2>
              <p className="brand-copy mt-3 max-w-md text-sm leading-7">
                A clear, human-facing layer for data collection, analytics, AI assistance, and operational monitoring.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-cyan-400/15 bg-[#071223] p-5 text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/70">Collect</p>
                <p className="mt-2 text-sm text-slate-300">
                  Bring field, citizen, device, and workflow data into one dependable stream.
                </p>
              </div>
              <div className="rounded-3xl border border-cyan-400/15 bg-[#071223] p-5 text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/70">Interpret</p>
                <p className="mt-2 text-sm text-slate-300">
                  Turn signals into dashboards, alerts, and recommendations people can actually use.
                </p>
              </div>
              <div className="rounded-3xl border border-orange-400/15 bg-[#071223] p-5 text-left sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-200/80">Deliver</p>
                <p className="mt-2 text-sm text-slate-300">
                  Launch systems that feel approachable on the surface and rigorous underneath.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
