import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, Vote, Tractor, School, Building, HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const FocusAreas = () => {
  const areas = [
    {
      icon: Landmark,
      title: 'Governance',
      description: 'Decision support, public dashboards, and transparent systems for administration at scale.',
      link: '/focus-areas/governance'
    },
    {
      icon: Vote,
      title: 'Civic Tech',
      description: 'Citizen-facing platforms that make participation, reporting, and service access more usable.',
      link: '/focus-areas/civic-tech'
    },
    {
      icon: Tractor,
      title: 'Farm Tech',
      description: 'Field intelligence tools for monitoring, planning, and acting faster across agricultural operations.',
      link: '/focus-areas/farm-tech'
    },
    {
      icon: Building,
      title: 'Government Operations',
      description: 'Operational visibility and workflow intelligence for agencies delivering critical services.',
      link: '/focus-areas/government-operations'
    },
    {
      icon: School,
      title: 'EdTech',
      description: 'Learning, administration, and institutional performance tools with a human-centered interface.',
      link: '/focus-areas/edtech'
    },
    {
      icon: HeartPulse,
      title: 'Health Tech',
      description: 'Future-ready monitoring and workflow support for teams that depend on timely intervention.',
      link: null
    }
  ];

  return (
    <section id="focus" className="brand-section py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="brand-kicker">Focus Areas</p>
          <h2 className="brand-heading mt-4 text-4xl font-bold md:text-5xl">
            One brand system. Multiple mission environments.
          </h2>
          <p className="brand-copy mx-auto mt-5 max-w-3xl text-lg">
            Sariki is most effective where information moves through people, institutions, and field operations at the same time.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="brand-panel flex flex-col rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-300/15 bg-[linear-gradient(180deg,rgba(255,166,43,0.18),rgba(255,166,43,0.04))]">
                <area.icon className="h-8 w-8 text-orange-200" />
              </div>
              <h3 className="brand-heading mt-6 text-2xl font-bold">{area.title}</h3>
              <p className="brand-copy mt-4 flex-grow leading-7">{area.description}</p>
              {area.link ? (
                <Link to={area.link} className="mt-8 w-full">
                  <Button className="w-full rounded-full border border-cyan-300/20 bg-transparent font-display text-sm uppercase tracking-[0.16em] text-cyan-100 hover:bg-cyan-400/10">
                    See Use Case
                  </Button>
                </Link>
              ) : (
                <Button
                  disabled
                  className="mt-8 w-full rounded-full border border-slate-700 bg-transparent font-display text-sm uppercase tracking-[0.16em] text-slate-500"
                >
                  Coming Soon
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;
