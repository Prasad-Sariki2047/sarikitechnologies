import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import BrandMark from '@/components/BrandMark';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (section) => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${section}`);
    } else {
      const element = document.querySelector(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Focus Areas', href: '#focus' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-400/10 bg-[#04070c]/88 backdrop-blur-xl"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="cursor-pointer">
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-3">
              <BrandMark size="sm" />
              <div>
                <div className="font-display text-xl font-bold uppercase tracking-[0.18em] text-[#ffa62b]">
                  Sariki
                </div>
                <p className="font-display text-[0.68rem] uppercase tracking-[0.34em] text-[#9ba6b2]">
                  Technologies
                </p>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
                  Look Into The Future
                </p>
              </div>
            </motion.div>
          </Link>

          <nav className="hidden items-center space-x-8 md:flex">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(item.href)}
                className="font-display text-sm uppercase tracking-[0.18em] text-slate-200 transition-colors duration-300 hover:text-cyan-300"
              >
                {item.name}
              </motion.button>
            ))}
            <Button
              onClick={() => handleNavClick('#contact')}
              className="rounded-full border border-orange-300/40 bg-[#ffa62b] px-6 font-display text-sm uppercase tracking-[0.16em] text-slate-950 shadow-[0_12px_30px_rgba(255,166,43,0.2)] transition-all duration-300 hover:bg-[#ffb94d]"
            >
              Talk To Sariki
            </Button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white md:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="brand-panel mt-4 rounded-3xl border border-cyan-400/15 p-4 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="block w-full py-3 text-left font-display text-sm uppercase tracking-[0.18em] text-slate-100 transition-colors hover:text-cyan-300"
              >
                {item.name}
              </button>
            ))}
            <Button
              onClick={() => handleNavClick('#contact')}
              className="mt-4 w-full rounded-full border border-orange-300/40 bg-[#ffa62b] font-display uppercase tracking-[0.16em] text-slate-950 hover:bg-[#ffb94d]"
            >
              Talk To Sariki
            </Button>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
