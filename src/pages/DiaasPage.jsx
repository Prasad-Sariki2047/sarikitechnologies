import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Database, Zap, BrainCircuit, ShieldCheck, Landmark, Tractor, School, Building, CheckCircle, GitBranch, Cloud, Rocket } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const BenefitCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-cyan-500/20 text-center"
  >
    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const DifferentiatorCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="flex items-start space-x-4 p-6 bg-slate-800/30 rounded-xl border border-purple-500/10"
  >
    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <h4 className="text-lg font-semibold text-white mb-1">{title}</h4>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  </motion.div>
);

const DiaasPage = () => {
  const benefits = [
    { icon: Rocket, title: "Faster, Informed Decision-Making", description: "Move from intuition to evidence-based decisions with real-time data and analytics." },
    { icon: Zap, title: "Increased Efficiency & Productivity", description: "Automate data crunching to free up employees for higher-value strategic work." },
    { icon: CheckCircle, title: "Cost Savings", description: "Avoid expensive on-premises systems and reduce fraud, waste, and error through data insights." },
    { icon: ShieldCheck, title: "Transparency & Accountability", description: "Build public trust by making data accessible and understandable through performance dashboards." },
  ];

  const differentiators = [
    { icon: GitBranch, title: "End-to-End Solution", description: "A comprehensive pipeline from data ingestion to advanced analysis and insight delivery in one unified service." },
    { icon: BrainCircuit, title: "AI-Driven Insights", description: "Proactive intelligence with built-in AI/ML to automatically detect patterns, anomalies, and predictions." },
    { icon: Cloud, title: "Cloud-Based Scalability", description: "Scale on demand to handle any data volume and access insights from anywhere, at any time." },
    { icon: ShieldCheck, title: "Integrated Governance & Security", description: "Data lineage, role-based access, and compliance are built-in, ensuring data is high-quality and secure." },
  ];

  const useCases = [
    { icon: Landmark, title: "Data-Driven Governance", description: "Analyze public datasets to improve policymaking, predict service needs, and enhance civic engagement." },
    { icon: Tractor, title: "Smart Agriculture", description: "Aggregate data from sensors and satellites to forecast crop yields, manage risks, and boost productivity." },
    { icon: School, title: "Education Analytics", description: "Consolidate student data to personalize learning, identify at-risk students, and improve administrative planning." },
    { icon: Building, title: "Government Operations", description: "Optimize internal processes, find inefficiencies in budgets, and predict maintenance needs for public infrastructure." },
  ];

  return (
    <>
      <Helmet>
        <title>Data Intelligence as a Service (DIaaS) - Sariki Technologies</title>
        <meta name="description" content="A cloud-based model for delivering data-driven insights and analytics to organizations as an on-demand service." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/">
              <Button variant="ghost" className="mb-8 text-cyan-300 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Data Intelligence as a Service (DIaaS)
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Leverage sophisticated data insights without building your own infrastructure.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">What is DIaaS?</h2>
              <p className="text-gray-300 leading-relaxed">
                DIaaS is a cloud-based model for delivering data-driven insights and analytics as an on-demand service. We handle the heavy lifting of collecting, cleaning, and analyzing data, then deliver findings via dashboards, reports, or APIs. This allows public agencies to improve decision-making efficiency and operational effectiveness.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img className="rounded-2xl shadow-2xl border border-cyan-500/20" alt="Abstract visualization of data intelligence and cloud services" src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" />
            </motion.div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Public Sector Use Cases</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {useCases.map((item, index) => (
                <BenefitCard key={item.title} {...item} delay={index * 0.1} />
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Strategic Benefits</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <BenefitCard key={benefit.title} {...benefit} delay={index * 0.1} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-3xl text-center border border-purple-500/20"
          >
            <h2 className="text-3xl font-bold text-white mb-6">DIaaS vs. Traditional Data Services</h2>
            <p className="text-gray-300 max-w-4xl mx-auto leading-relaxed mb-10">
              DIaaS provides a comprehensive, AI-driven, and scalable cloud solution that traditional services can't match. It's an agile approach that keeps pace with technology and evolving government needs.
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {differentiators.map((item, index) => (
                <DifferentiatorCard key={item.title} {...item} delay={index * 0.15} />
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DiaasPage;