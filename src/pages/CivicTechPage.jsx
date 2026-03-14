import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Smartphone, Users, CheckCircle, Shield, Scale } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const InfoCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-green-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-emerald-500 to-green-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const CivicTechPage = () => {
  const useCases = [
    { icon: MessageSquare, title: "24/7 Service Portals & Chatbots", description: "Provide residents round-the-clock answers and assistance with AI-powered virtual assistants for bills, reports, and information." },
    { icon: Smartphone, title: "Mobile Civic Apps", description: "Enable citizens to request services, submit complaints, and receive local alerts via smartphone, putting 'City Hall in your pocket'." },
    { icon: Users, title: "E-Participation & Crowdsourcing", description: "Facilitate e-town halls, online polls, and participatory budgeting to let residents vote on and influence community projects." },
  ];

  const differentiators = [
    { icon: Users, title: "User-Centric Design & Inclusivity", description: "Solutions are designed for broad public use, emphasizing simplicity, multiple languages, and accessibility for all skill levels." },
    { icon: Shield, title: "Trust & Transparency Features", description: "Build trust with mechanisms that show the status of reported issues and results of public consultations openly." },
    { icon: Scale, title: "Scalability & Security", description: "Engineered to serve millions of users with robust security to protect personal data and handle usage spikes during events." },
  ];

  return (
    <>
      <Helmet>
        <title>Civic Technology Solutions - Sariki Technologies</title>
        <meta name="description" content="Building digital bridges between citizens and government with innovative tech to increase public engagement and improve service delivery." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#focus">
              <Button variant="ghost" className="mb-8 text-green-300 hover:text-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">
              Civic Technology Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Empowering citizens and transforming the public service experience.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">Solution Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                Civic technology solutions build digital bridges between citizens and government, leveraging innovative tech to increase public engagement and improve service delivery. The goal is to make government services "digital-first" and empower citizens to actively participate in governance.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-green-500/20" alt="A diverse group of people using mobile devices to interact with city services" src="https://images.unsplash.com/photo-1536855337232-a0f6f6f57142" />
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
            className="bg-gradient-to-r from-emerald-600/80 to-green-600/80 p-10 rounded-3xl mb-20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">Benefits and Impact</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-emerald-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Increased Citizen Engagement</h4>
                <p className="text-gray-200">Lower barriers to participation, leading to record engagement levels and a more empowered citizenry.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-emerald-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Improved Service Delivery</h4>
                <p className="text-gray-200">Digital self-service options mean citizens get what they need faster, cutting wait times and inconvenience.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-emerald-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Cost & Efficiency Gains</h4>
                <p className="text-gray-200">Shifting interactions online saves resources, reduces call center load, and streamlines workflows for officials.</p>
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

export default CivicTechPage;