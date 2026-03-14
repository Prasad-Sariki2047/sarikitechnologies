import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, BrainCircuit, Zap, Shield, GitBranch } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-amber-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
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
    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-amber-500/20 group"
  >
    <div className="h-48 overflow-hidden">
      <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
    </div>
    <div className="p-6">
      <h4 className="text-lg font-semibold text-amber-300 mb-2">{title}</h4>
      <p className="text-gray-300 text-sm mb-4">{description}</p>
      <p className="text-xs text-gray-500 italic">Source: {source}</p>
    </div>
  </motion.div>
);

const AIPoweredInsightsPage = () => {
  const features = [
    { icon: BrainCircuit, title: "Domain-Specific AI Models", description: "We build and tune models with domain knowledge baked in, leading to more accurate and relevant insights than generic AI tools." },
    { icon: Shield, title: "Explainability and Trust", description: "Our solutions include explainable AI features, highlighting factors that lead to a conclusion to build trust and ensure transparency." },
    { icon: GitBranch, title: "Integration with Existing Systems", description: "We design AI insights to plug into your current workflows, making adoption seamless and weaving AI into your decision process." },
    { icon: Zap, title: "Scalable, Secure AI Infrastructure", description: "Our solution leverages scalable infrastructure that can handle big data and complex models, with a focus on security and compliance." },
  ];

  const useCases = [
    { title: "Smart Traffic Optimization", description: "São Paulo's AI-driven system adjusted traffic signals dynamically, dropping travel times by 25% and emissions by 15%.", source: "blog.govnet.co.uk", image: "Futuristic view of city traffic with AI-powered data overlays" },
    { title: "Agricultural Intelligence", description: "India's FASAL program uses AI to forecast crop yields, helping farmers make better decisions and increasing their income.", source: "cio.inc", image: "A farmer checking a tablet with crop data in a field" },
    { title: "Public Services and Health", description: "Singapore deployed AI chatbots across 70+ agencies, cutting call center workload by half and improving response times by 80%.", source: "blog.govnet.co.uk", image: "A person interacting with a government service chatbot on a phone" },
  ];

  return (
    <>
      <Helmet>
        <title>AI-Powered Insights - Sariki Technologies</title>
        <meta name="description" content="Leverage artificial intelligence and machine learning to discover patterns, make predictions, and add a layer of foresight to your data." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#services">
              <Button variant="ghost" className="mb-8 text-amber-300 hover:text-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              AI-Powered Insights
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Adding a layer of intelligence and foresight to your data.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">What It Is</h2>
              <p className="text-gray-300 leading-relaxed">
                AI-Powered Insights uses artificial intelligence to discover patterns and make predictions that traditional analysis might miss. Instead of just looking at historical trends, AI models can forecast future scenarios, detect anomalies in real time, and even recommend optimal actions.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-amber-500/20" alt="Abstract visualization of a neural network or AI brain" src="https://images.unsplash.com/photo-1695144244472-a4543101ef35" />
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
            className="bg-gradient-to-r from-amber-600/80 to-orange-600/80 p-10 rounded-3xl text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Tangible Benefits</h2>
            <p className="text-gray-200 max-w-4xl mx-auto leading-relaxed">
              AI-Powered Insights deliver proactive and hidden insights that create significant value. The biggest advantage is shifting from reactive to proactive operations, enabling you to take action before a problem fully emerges. This leads to cost savings, improved service continuity, and innovative solutions.
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AIPoweredInsightsPage;