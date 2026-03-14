import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, PieChart, Users, BarChartHorizontal, Lock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-cyan-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-cyan-600 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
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
    className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-cyan-500/20 group"
  >
    <div className="h-48 overflow-hidden">
      <img
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        alt={title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
    </div>
    <div className="p-6">
      <h4 className="text-lg font-semibold text-cyan-300 mb-2">{title}</h4>
      <p className="text-gray-300 text-sm mb-4">{description}</p>
      <p className="text-xs text-gray-500 italic">Source: {source}</p>
    </div>
  </motion.div>
);

const AnalyticsVisualizationPage = () => {
  const features = [
    { icon: PieChart, title: "User-Friendly, Interactive Design", description: "Dashboards are designed so even non-technical users can navigate them intuitively, with features like natural language summaries." },
    { icon: BarChartHorizontal, title: "Customization for Sector Needs", description: "We bring expertise in tailoring analytics to what matters in your field, be it traffic management, education, or public health." },
    { icon: Users, title: "Real-Time and Big Data Capabilities", description: "Our visualization layer can handle real-time feeds and large datasets, putting millions of data points on a map or updating charts every second." },
    { icon: Lock, title: "Secure Sharing and Collaboration", description: "Our platform allows role-based access, ensuring compliance with data privacy rules like FERPA and HIPAA while enabling team collaboration." },
  ];

  const useCases = [
    { title: "Government Transparency (Civic Tech)", description: "City budget data is transformed into an interactive online portal where citizens explore how each dollar is spent, building trust and engagement.", source: "eunasolutions.com", image: "Interactive city budget dashboard on a computer screen" },
    { title: "Education Analytics", description: "A school district uses a dashboard to identify which schools or student groups need additional support by visualizing performance data across demographics.", source: "naspaa.org", image: "Education dashboard showing student performance metrics" },
    { title: "Transportation & City Planning", description: "In Las Vegas, officials used a road safety dashboard to pinpoint that 77% of severe accidents occurred on just 11% of roadways, prioritizing safety improvements.", source: "inrix.com", image: "GIS map showing traffic accident hotspots in a city" },
  ];

  return (
    <>
      <Helmet>
        <title>Analytics & Visualization - Sariki Technologies</title>
        <meta name="description" content="Discover how Sariki Technologies turns complex data into clear, actionable insights through interactive dashboards, maps, and charts." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#services">
              <Button variant="ghost" className="mb-8 text-cyan-300 hover:text-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Analytics & Visualization
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Turning processed data into clear, actionable insights.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">What It Is</h2>
              <p className="text-gray-300 leading-relaxed">
                Analytics & Visualization is all about turning processed data into clear, actionable insights. We use analytics tools to find patterns and trends, then present the findings through intuitive visuals like interactive dashboards, maps, and charts. This service answers the question, “What is the data telling us?”
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-cyan-500/20" alt="A vibrant and complex data visualization dashboard with charts and graphs" src="https://images.unsplash.com/photo-1548230445-ca4ebd9755a8" />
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
            className="bg-gradient-to-r from-cyan-600/80 to-purple-600/80 p-10 rounded-3xl text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Tangible Benefits</h2>
            <p className="text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Our service delivers clarity that drives smarter actions. Key benefits include faster decisions, improved public engagement, and compelling data storytelling. Leaders can grasp situations in minutes, not days, and respond to opportunities immediately, saving money and improving service quality.
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AnalyticsVisualizationPage;