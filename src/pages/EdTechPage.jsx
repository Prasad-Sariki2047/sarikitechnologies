import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, UserCheck, Laptop, BarChart3, CheckCircle, Shield, Globe } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const InfoCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-slate-800/50 p-6 rounded-2xl border border-purple-500/20"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-violet-500 to-purple-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const EdTechPage = () => {
  const useCases = [
    { icon: UserCheck, title: "Personalized Learning Platforms", description: "AI-driven apps that adjust difficulty and content for each learner, ensuring students stay challenged and supported." },
    { icon: Laptop, title: "Online Classrooms & Remote Learning", description: "Virtual classroom software enabling students to access lessons, submit homework, and take quizzes from anywhere." },
    { icon: BarChart3, title: "Academic Analytics & Early Warning", description: "Data dashboards that aggregate student indicators to flag at-risk students for timely intervention and support." },
  ];

  const differentiators = [
    { icon: Globe, title: "Equity and Access", description: "Emphasis on ensuring all students have access to devices, internet, and quality content to bridge the digital divide." },
    { icon: CheckCircle, title: "Curriculum Alignment and Standards", description: "Content is vetted and aligned to national or state curriculum standards and testing requirements." },
    { icon: Shield, title: "Scale and Data Privacy", description: "Solutions scale to millions of students and adhere strictly to student data privacy laws like FERPA." },
  ];

  return (
    <>
      <Helmet>
        <title>Educational Technology Solutions - Sariki Technologies</title>
        <meta name="description" content="Transforming learning through personalization, data analytics, and digital content to create student-centric, accessible, and effective education." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/#focus">
              <Button variant="ghost" className="mb-8 text-purple-300 hover:text-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
              Educational Technology Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Personalizing learning and empowering educators with data-driven insights.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-white mb-4">Solution Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                Our EdTech solutions aim to transform learning through personalization, data analytics, and digital content. We leverage technology to make teaching more student-centric, accessible, and effective, helping address diverse learning needs at scale in public education.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <img class="rounded-2xl shadow-2xl border border-purple-500/20" alt="Students in a modern classroom using tablets for learning" src="https://images.unsplash.com/photo-1694532409338-e5dceca0b2e4" />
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
            className="bg-gradient-to-r from-violet-600/80 to-purple-600/80 p-10 rounded-3xl mb-20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">Benefits and Impact</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-violet-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Improved Learning Outcomes</h4>
                <p className="text-gray-200">Drive higher test scores and better mastery of material through personalized learning programs.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-violet-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Increased Engagement</h4>
                <p className="text-gray-200">Keep students motivated with interactive and adaptive technologies that make learning more engaging.</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="w-10 h-10 text-violet-300 mb-2" />
                <h4 className="font-semibold text-lg text-white">Teacher Efficiency</h4>
                <p className="text-gray-200">Save educators time with automation and provide deeper insights with rich data analytics.</p>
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

export default EdTechPage;