import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Landmark, BarChart, Users, Shield, GitBranch, CheckCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const InfoCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-blue-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-sky-500 to-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const GovernancePage = () => {
  const useCases = [
    { icon: BarChart, title: "Performance Dashboards & Open Data", description: "Track key metrics in real time to monitor performance, enabling quick intervention and strengthening public accountability." },
    { icon: GitBranch, title: "Evidence-Based Policy Planning", description: "Utilize analytics platforms to simulate policy outcomes, ensuring decisions are backed by data and insights." },
    { icon: Users, title: "Stakeholder Feedback Systems", description: "Integrate citizen feedback through digital platforms to ensure policies reflect real community needs and priorities." },
  ];

  const differentiators = [
    { icon: Shield, title: "Policy & Compliance Focus", description: "Solutions are tailored to public sector needs, embedding compliance, audit trails, and privacy safeguards by design." },
    { icon: GitBranch, title: "Cross-Agency Integration", description: "Break down government silos by integrating data across departments for a coordinated, whole-of-government view." },
    { icon: Users, title: "Public Accountability & Engagement", description: "Prioritize transparency with features like open data portals, citizen dashboards, and participatory tools." },
  ];

  return (
    <>
      <Helmet>
        <title>Governance Solutions - Sariki Technologies</title>
        <meta name="description" content="Data-driven solutions for transparent, efficient, and accountable governance. Empowering leaders to make informed decisions with speed and accuracy." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#focus">
              <Button variant="ghost" className="mb-8 text-blue-300 hover:text-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
              Governance Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Driving transparent, efficient, and data-driven public administration.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">Solution Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                Our Governance solutions focus on data-driven decision making and transparent administration. We use digital platforms, analytics, and real-time data to help leaders allocate resources wisely, monitor performance, and craft evidence-based policies. The result is a more accountable and responsive government.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-blue-500/20" alt="Modern city hall with data visualizations overlaid" src="https://images.unsplash.com/photo-1678701688404-d06519da4b1a" />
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
            className="bg-gradient-to-r from-sky-600/80 to-blue-600/80 p-10 rounded-3xl mb-20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">Benefits and Impact</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-sky-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Efficiency Gains</h4>
                <p className="text-gray-200">Dramatically improve service outcomes and operational speed by highlighting waste and streamlining processes.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-sky-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Transparency and Trust</h4>
                <p className="text-gray-200">Build public trust by opening up data, tracking metrics publicly, and reducing opportunities for corruption.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-sky-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Better Outcomes</h4>
                <p className="text-gray-200">Achieve measurable improvements in public services and mission outcomes through evidence-based policies.</p>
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

export default GovernancePage;