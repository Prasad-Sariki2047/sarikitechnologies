import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BrandMark from '@/components/BrandMark';

const Footer = () => {
  const year = new Date().getFullYear();

  const footerLinks = {
    Services: [
      { name: 'Data Collection', path: '/services/data-collection' },
      { name: 'Analytics & Visualization', path: '/services/analytics-visualization' },
      { name: 'AI-Powered Insights', path: '/services/ai-powered-insights' },
      { name: 'Data Governance', path: '/services/data-governance' }
    ],
    'Focus Areas': [
      { name: 'Governance', path: '/focus-areas/governance' },
      { name: 'Civic Technology', path: '/focus-areas/civic-tech' },
      { name: 'Farm Technology', path: '/focus-areas/farm-tech' },
      { name: 'Educational Technology', path: '/focus-areas/edtech' },
      { name: 'Government Operations', path: '/focus-areas/government-operations' }
    ],
    Company: [
      { name: 'Home', path: '/#home' },
      { name: 'About', path: '/#about' },
      { name: 'Contact', path: '/#contact' },
      { name: 'DIaaS', path: '/diaas' }
    ],
    Support: [
      { name: 'Terms of Service', path: '/terms-of-service' },
      { name: 'Cookie Policy', path: '/cookie-policy' },
      { name: 'Training', path: 'https://2k47.in/' }
    ]
  };

  return (
    <footer className="border-t border-cyan-400/10 bg-[#04070c]">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-4">
              <BrandMark size="md" />
              <div>
                <div className="font-display text-2xl font-bold uppercase tracking-[0.18em] text-[#ffa62b]">
                  Sariki
                </div>
                <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9ba6b2]">
                  Technologies
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
                  Look Into The Future
                </p>
              </div>
            </div>
            <p className="brand-copy mb-6 mt-6 max-w-md leading-8">
              Applied AI, data systems, and decision support for public platforms, institutions, and operational teams that need clarity fast.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="rounded-full border border-cyan-400/15 px-4 py-2 text-sm text-cyan-100 transition-colors hover:bg-cyan-400/10" href="mailto:info@sarikitechnologies.com">
                info@sarikitechnologies.com
              </a>
              <a className="rounded-full border border-orange-400/15 px-4 py-2 text-sm text-orange-100 transition-colors hover:bg-orange-400/10" href="tel:+919642047100">
                +91 964 2047 100
              </a>
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">{category}</span>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.path.startsWith('http') ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 transition-colors duration-300 hover:text-cyan-200"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className="text-slate-400 transition-colors duration-300 hover:text-cyan-200"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between border-t border-cyan-400/10 pt-8 md:flex-row"
        >
          <p className="text-sm text-slate-400">
            © {year} Sariki Technologies. All rights reserved.
          </p>
          <div className="mt-4 flex space-x-6 md:mt-0">
            <Link
              to="/terms-of-service"
              className="text-sm text-slate-400 transition-colors duration-300 hover:text-cyan-200"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookie-policy"
              className="text-sm text-slate-400 transition-colors duration-300 hover:text-cyan-200"
            >
              Cookie Policy
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
