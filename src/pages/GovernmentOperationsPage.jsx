import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bot, FileText, Map, CheckCircle, Shield, Globe } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const InfoCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-red-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-rose-500 to-red-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const GovernmentOperationsPage = () => {
  const useCases = [
    { icon: Bot, title: "Robotic Process Automation", description: "Use RPA bots to handle routine administrative tasks like data entry, form processing, and record reconciliation." },
    { icon: FileText, title: "Digital Permitting and Licensing", description: "Move traditional paper-based processes online with self-service portals for applications, uploads, and approvals." },
    { icon: Map, title: "Smart City Operations Centers", description: "Integrated centers analyzing real-time data from city systems to proactively manage traffic, utilities, and services." },
  ];

  const differentiators = [
    { icon: Globe, title: "Legacy System Integration", description: "Designed to be flexible and interoperable, linking old and new systems without disrupting critical government functions." },
    { icon: Shield, title: "Regulatory and Security Compliance", description: "Adhere to strict regulations and high security standards to meet government criteria for sensitive citizen data." },
    { icon: CheckCircle, title: "Scale and Public Impact", description: "Built to scale for millions of users and evaluated on public value measures like citizen satisfaction and equity." },
  ];

  return (
    <>
      <Helmet>
        <title>Government Operations Solutions - Sariki Technologies</title>
        <meta name="description" content="Streamlining internal processes of public agencies through intelligent automation, process optimization, and modern workflow design." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#focus">
              <Button variant="ghost" className="mb-8 text-red-300 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Focus Areas
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-rose-400 to-red-500 bg-clip-text text-transparent">
              Government Operations Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Modernizing the back office for a more responsive and nimble government.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">Solution Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                Our solutions streamline the internal processes of public agencies through intelligent automation and modern workflow design. By reducing red tape and manual work, we enable agencies to deliver services faster and allocate more time to mission-critical work.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-red-500/20" alt="A futuristic government operations center with data dashboards" src="https://images.unsplash.com/photo-1688413399498-e35ed74b554f" />
            </motion.div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Practical Use Cases</h2>
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
              {useCases.map((item, index) => (
                <InfoCard key={item.title} {...item} delay={index * 0.1} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-rose-600/80 to-red-600/80 p-10 rounded-3xl mb-20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">Benefits and Impact</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-rose-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Cost Reduction & Efficiency</h4>
                <p className="text-gray-200">Yield major cost savings and free employee time by automating routine tasks and reducing errors.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-rose-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Faster Service Delivery</h4>
                <p className="text-gray-200">Directly benefit citizens through quicker service, with approvals for benefits and licenses in days, not weeks.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-rose-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Improved Quality & Accountability</h4>
                <p className="text-gray-200">Reduce human error and provide better tracking with digital workflows, making services more reliable.</p>
              </div>
            </div>
          </motion.div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Key Differentiators for Public Sector</h2>
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
              {differentiators.map((item, index) => (
                <InfoCard key={item.title} {...item} delay={index * 0.1} />
              ))}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default GovernmentOperationsPage;