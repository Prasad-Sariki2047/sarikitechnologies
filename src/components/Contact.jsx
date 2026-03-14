import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import BrandMark from '@/components/BrandMark';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const webhookUrl = 'https://hooks.zapier.com/hooks/catch/24788591/u1nkxyo/';

    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        mode: 'no-cors',
      });

      toast({
        title: 'Message Sent!',
        description: "Thanks for reaching out. We'll get back to you soon!",
      });
      setFormData({ name: '', email: '', company: '', message: '' });

    } catch (error) {
      toast({
        title: 'Network Error!',
        description: 'Could not send the message. Please check your internet connection and try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'info@sarikitechnologies.com',
      description: 'Get in touch for project inquiries'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+91 964 2047 100',
      description: 'Speak directly with our team'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: 'APIS IT Incubation Centre, Hill No - 03, Sunrise Startup Village Rd, Pedda Rushikonda, Visakhapatnam, Andhra Pradesh 530048',
      description: 'Schedule an in-person meeting'
    }
  ];

  return (
    <section className="brand-section py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="brand-kicker">Contact</p>
          <h2 className="brand-heading mt-4 text-4xl font-bold md:text-5xl">
            Get In Touch
          </h2>
          <p className="brand-copy mx-auto mt-5 max-w-3xl text-lg">
            If you need applied AI, operational visibility, or a sharper digital interface, start the conversation here.
          </p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="brand-panel rounded-[2rem] p-8"
          >
            <h3 className="brand-heading mb-6 text-2xl font-bold">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-2xl border border-cyan-400/15 bg-[#071223] px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                    placeholder="Your name"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-2xl border border-cyan-400/15 bg-[#071223] px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                    placeholder="your@email.com"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full rounded-2xl border border-cyan-400/15 bg-[#071223] px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                  placeholder="Your company"
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full resize-none rounded-2xl border border-cyan-400/15 bg-[#071223] px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                  placeholder="Tell us what system, workflow, or challenge you want to improve..."
                  required
                  disabled={isSubmitting}
                />
              </div>
              <Button
                type="submit"
                className="w-full rounded-full border border-orange-300/40 bg-[#ffa62b] py-6 font-display text-sm uppercase tracking-[0.18em] text-slate-950 hover:bg-[#ffb94d]"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Send Brief
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="brand-panel rounded-[2rem] p-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="brand-kicker">Contact Information</p>
                  <h3 className="brand-heading mt-4 text-2xl font-bold">Talk to a team that can ship</h3>
                  <p className="brand-copy mt-4 text-lg leading-8">
                    Share the context, the friction point, and the outcome you need. We can map the right service path from there.
                  </p>
                </div>
                <BrandMark size="lg" className="shrink-0" />
              </div>

              <div className="mt-8 space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4 rounded-2xl border border-cyan-400/12 bg-[#071223] p-5 transition-all duration-300"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10">
                      <info.icon className="h-5 w-5 text-cyan-200" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{info.title}</h4>
                      <p className="mt-1 font-medium text-cyan-200">{info.details}</p>
                      <p className="mt-1 text-sm text-slate-400">{info.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.75rem] border border-orange-400/12 bg-[linear-gradient(180deg,rgba(255,166,43,0.1),rgba(255,166,43,0.02))] p-6">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-orange-200" />
                  <p className="font-display text-sm uppercase tracking-[0.18em] text-orange-100">What To Send</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  Include your sector, current workflow, where delays happen, and what outcome you want the system to improve. That shortens the first review cycle immediately.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
