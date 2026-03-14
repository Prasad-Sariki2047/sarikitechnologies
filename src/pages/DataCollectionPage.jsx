import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Database, Zap, CheckSquare, Scaling } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-purple-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-purple-600 to-cyan-600 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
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
    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-purple-500/20 group"
  >
    <div className="h-48 overflow-hidden">
      <img
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        alt={title}
       src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
    </div>
    <div className="p-6">
      <h4 className="text-lg font-semibold text-purple-300 mb-2">{title}</h4>
      <p className="text-gray-300 text-sm mb-4">{description}</p>
      <p className="text-xs text-gray-500 italic">Source: {source}</p>
    </div>
  </motion.div>
);

const DataCollectionPage = () => {
  const features = [
    { icon: Database, title: "Multi-Source Integration", description: "Seamless connectors for various data types, from sensor telemetry to legacy government systems and modern APIs, all funneled into one platform." },
    { icon: Zap, title: "Real-Time Processing", description: "Built for immediacy, our pipelines process data streams on the fly, ensuring stakeholders see current data, not last week’s." },
    { icon: CheckSquare, title: "Automated Data Validation", description: "Our system automatically checks incoming data for errors, inconsistencies, and duplicates, ensuring high data quality from the start." },
    { icon: Scaling, title: "Scalability and Reliability", description: "Designed for government-scale operations, our infrastructure handles billions of records and sudden surges without downtime, ensuring compliance and security." },
  ];

  const useCases = [
    { title: "Smart Transportation", description: "A U.S. county integrated data from drones, wearables, and weather sensors into a unified dashboard, giving first responders 'the right information at the right time'.", source: "dhs.gov", image: "City traffic management center with live data feeds on screens" },
    { title: "Precision Agriculture", description: "Smart agriculture systems that collect and process sensor data have boosted crop yields by up to 30% through precise monitoring and resource optimization.", source: "farmonaut.com", image: "Drone flying over a lush green farm field" },
    { title: "Public Health & Civic Data", description: "Aggregating 311 service requests across districts can reveal emerging issues like water outages or road damage sooner, leading to quicker fixes.", source: "Internal Study", image: "Dashboard showing public health data and civic engagement metrics" },
  ];

  return (
    <>
      <Helmet>
        <title>Data Collection & Processing - Sariki Technologies</title>
        <meta name="description" content="Learn how Sariki Technologies excels in data collection and processing, turning raw data into a single source of truth for informed decisions." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#services">
              <Button variant="ghost" className="mb-8 text-purple-300 hover:text-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Data Collection & Processing
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transforming scattered information into a single source of truth that powers informed decisions.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">What It Is</h2>
              <p className="text-gray-300 leading-relaxed">
                Data Collection & Processing involves gathering information from diverse sources (sensors, databases, public feeds) and transforming it into a usable form in real time. In practical terms, this means automating the tedious work of pulling data from multiple systems, cleaning it, and processing it so it’s ready for analysis.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img className="rounded-2xl shadow-2xl border border-purple-500/20" alt="Abstract visualization of data streams flowing and connecting" src="https://images.unsplash.com/photo-1548230445-ca4ebd9755a8" />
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
            className="bg-gradient-to-r from-purple-600/80 to-cyan-600/80 p-10 rounded-3xl text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Tangible Benefits</h2>
            <p className="text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Streamlining data collection leads to faster decision-making and cost savings. Automation replaces manual data wrangling, allowing your staff to spend less time cleaning data and more time acting on insights. The result is budget savings, reduced errors, and the ability to respond swiftly to any situation.
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DataCollectionPage;