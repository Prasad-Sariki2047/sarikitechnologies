import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Droplets, Dna, BarChart, CheckCircle, Shield, Globe } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const InfoCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-orange-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const FarmTechPage = () => {
  const useCases = [
    { icon: Droplets, title: "Precision Irrigation Systems", description: "Use soil moisture sensors and weather data to water crops only when and where needed, conserving water and energy." },
    { icon: Dna, title: "Drone & Satellite Crop Monitoring", description: "Detect plant stress, pests, and nutrient deficiencies early with multispectral imagery to enable targeted treatment." },
    { icon: BarChart, title: "Predictive Analytics for Farm Management", description: "Leverage AI models to guide decisions on planting dates, pest outbreaks, and risk mitigation for farming communities." },
  ];

  const differentiators = [
    { icon: Globe, title: "Food Security and Scale", description: "Solutions align with government goals of ensuring food security and are scalable through public programs for wide impact." },
    { icon: Shield, title: "Integration with Policy Programs", description: "Unlike consumer gadgets, our solutions integrate with government initiatives like soil health programs and crop insurance." },
    { icon: CheckCircle, title: "Sustainability and Compliance", description: "Emphasize sustainable practices like water conservation and include features to help document compliance with regulations." },
  ];

  return (
    <>
      <Helmet>
        <title>Farm Technology Solutions - Sariki Technologies</title>
        <meta name="description" content="Enhancing agricultural productivity and sustainability with precision agriculture, IoT sensors, and AI-driven analytics." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#focus">
              <Button variant="ghost" className="mb-8 text-orange-300 hover:text-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Farm Technology Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Revolutionizing agriculture with data-informed decisions for higher yields.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">Solution Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                Farm technology (Agri-Tech) brings the power of precision agriculture to enhance productivity and sustainability. Using IoT sensors, drone imagery, and AI-driven analytics, we help farmers optimize every aspect of farming for higher yields and efficient resource use.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-orange-500/20" alt="A drone flying over a lush green farm field" src="https://images.unsplash.com/photo-1697537335799-3e454d5f7621" />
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
            className="bg-gradient-to-r from-yellow-600/80 to-orange-600/80 p-10 rounded-3xl mb-20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">Benefits and Impact</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-yellow-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Higher Yields & Productivity</h4>
                <p className="text-gray-200">Significantly increase crop yields and farm profits through data-driven irrigation and cultivation strategies.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-yellow-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Resource Efficiency</h4>
                <p className="text-gray-200">Cut down on wasted resources like water, fertilizers, and fuel, improving both bottom line and environmental footprint.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-yellow-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Risk Mitigation</h4>
                <p className="text-gray-200">Anticipate and manage risks like droughts and pest invasions with predictive analytics and early detection.</p>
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

export default FarmTechPage;