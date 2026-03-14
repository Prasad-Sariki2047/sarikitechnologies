import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, FileCheck, Lock, Scaling } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-teal-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const UseCaseCard = ({ image, title, description, source, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-teal-500/20 group"
  >
    <div className="h-48 overflow-hidden">
      <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
    </div>
    <div className="p-6">
      <h4 className="text-lg font-semibold text-teal-300 mb-2">{title}</h4>
      <p className="text-gray-300 text-sm mb-4">{description}</p>
      <p className="text-xs text-gray-500 italic">Source: {source}</p>
    </div>
  </motion.div>
);

const DataGovernancePage = () => {
  const features = [
    { icon: FileCheck, title: "Policy Framework & Culture Building", description: "We help build a sustainable governance framework, crafting policies and training staff to create a culture that values data quality." },
    { icon: Scaling, title: "Comprehensive Toolset", description: "We deploy tools like data catalogs, lineage trackers, and automated quality monitoring for continuous oversight of data health." },
    { icon: Lock, title: "Security & Privacy by Design", description: "Our framework embeds security at every level, with granular user roles, data masking, and adherence to standards like HIPAA and FERPA." },
    { icon: ShieldCheck, title: "Adaptability and Scalability", description: "Our governance solutions cover data across multiple agencies and adapt as new data sources or regulations emerge, future-proofing your infrastructure." },
  ];

  const useCases = [
    { title: "Compliance in Government Services", description: "A social services department uses role-based access to protect citizen privacy, with all changes logged for easy auditing and compliance.", source: "aimultiple.com", image: "A secure government database interface showing access logs" },
    { title: "Data Quality in Smart Cities", description: "A city's departments consolidate databases with unified standards, saving analysts hours of scrubbing and reconciling conflicting information.", source: "publicsectornetwork.com", image: "A clean, unified dashboard for smart city operations" },
    { title: "Education and Healthcare Data", description: "A state education department enforces anonymization of student data for analysis, ensuring privacy and compliance with laws like FERPA.", source: "gov.uk", image: "A medical professional reviewing secure patient data on a tablet" },
  ];

  return (
    <>
      <Helmet>
        <title>Data Governance - Sariki Technologies</title>
        <meta name="description" content="Manage data as a strategic asset with Sariki Technologies, ensuring its quality, security, privacy, and compliance throughout its life cycle." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#services">
              <Button variant="ghost" className="mb-8 text-teal-300 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Services
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Data Governance
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Managing data as a strategic asset to ensure quality, security, and trust.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">What It Is</h2>
              <p className="text-gray-300 leading-relaxed">
                Data Governance is the practice of managing data as a strategic asset – ensuring its quality, security, privacy, and compliance. It’s the policies, procedures, and tools that make sure your data is accurate, consistent, and used properly, forming a foundation of trustworthy data for all analytics and AI.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-teal-500/20" alt="An abstract image representing secure data flowing through a structured system" src="https://images.unsplash.com/photo-1695668548342-c0c1ad479aee" />
            </motion.div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Key Features & Differentiators</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} {...feature} delay={index * 0.1} />
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Real-World Use Cases</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <UseCaseCard key={useCase.title} {...useCase} delay={index * 0.15} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-teal-600/80 to-cyan-600/80 p-10 rounded-3xl text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Tangible Benefits</h2>
            <p className="text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Investing in Data Governance yields strong returns in risk reduction, efficiency, and trust. It leads to better decision-making, significant cost savings by preventing expensive errors and fines, and enhanced security that builds public confidence.
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DataGovernancePage;