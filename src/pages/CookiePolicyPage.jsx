import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const CookiePolicyPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const Section = ({ title, children }) => (
    <motion.div variants={itemVariants} className="mb-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">{title}</h2>
      <div className="space-y-4 text-gray-300 leading-relaxed">{children}</div>
    </motion.div>
  );

  const SubSection = ({ title, children }) => (
    <div className="mt-6">
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <div className="space-y-4 text-gray-300">{children}</div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Cookie Policy - Sariki Technologies</title>
        <meta name="description" content="Learn about the cookies and similar tracking technologies used on the Sariki Technologies website." />
      </Helmet>
      <Header />
      <main className="pt-24 pb-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Cookie Policy
              </h1>
              <p className="text-gray-400">Effective Date: September 29, 2025</p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <Section title="Introduction">
                <p>
                  Sariki Technologies (“Sariki,” “we,” or “us”) uses cookies and similar tracking technologies on our website to provide, improve, and personalize your experience. This Cookie Policy explains what cookies are, which types we use, and how you can manage your preferences. This policy works in tandem with our Privacy Policy, which provides further details on how we protect your data.
                </p>
              </Section>

              <Section title="What Are Cookies?">
                <p>
                  Cookies are small text files that websites place on your computer or mobile device when you visit. These files contain information that is used to remember you and your preferences, either for a single visit (through a “session cookie”) or for multiple repeat visits (via a “persistent cookie”). Cookies serve several purposes – they can make the site run efficiently, allow features like remembering login status or language settings, and help us understand how people use our site.
                </p>
                <p>
                  In addition to cookies, we may use other tracking technologies such as web beacons or local storage. In this policy, we refer to all these technologies collectively as “cookies” for simplicity.
                </p>
                <SubSection title="First-Party vs Third-Party Cookies">
                  <p><strong>First-party cookies</strong> are those set by Sariki’s website (the domain you are visiting). Only we can read these.</p>
                  <p><strong>Third-party cookies</strong> are set by other domains or services that we integrate into our site – for example, analytics providers or social media platforms. These allow those parties to recognize your browser when you visit our site and potentially when you visit other sites that also use their services.</p>
                </SubSection>
              </Section>

              <Section title="Why We Use Cookies">
                <p>We use cookies to make our website work smoothly and to enhance your overall experience. Specifically, cookies help us to:</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong>Remember your preferences and settings:</strong> For example, remembering your language or region choices.</li>
                  <li><strong>Keep you logged in:</strong> Enabling you to navigate between pages without logging in repeatedly.</li>
                  <li><strong>Analyze site usage and performance:</strong> Understanding how visitors interact with our site to improve content and services.</li>
                  <li><strong>Personalize content:</strong> Customizing the content or layout based on your interests.</li>
                  <li><strong>Support marketing efforts:</strong> Measuring the effectiveness of our own marketing campaigns and for limited, relevant retargeting.</li>
                </ul>
              </Section>

              <Section title="Types of Cookies We Use">
                <SubSection title="Essential Cookies">
                  <p>These are necessary for the website to function correctly and securely. They enable core functionality like navigation and access to secure areas. Because they are necessary, they are generally placed without requiring user consent.</p>
                </SubSection>
                <SubSection title="Analytics Cookies">
                  <p>These collect aggregated and anonymous information about how visitors use our site, helping us improve its performance. We use tools like Google Analytics with privacy-friendly configurations.</p>
                </SubSection>
                <SubSection title="Marketing (and Advertising) Cookies">
                  <p>These track your browsing habits to help us deliver content that is more relevant to you, such as measuring campaign effectiveness or for retargeting on platforms like LinkedIn. We will obtain your consent before setting these cookies.</p>
                </SubSection>
                <SubSection title="Preference Cookies">
                  <p>These remember your choices and preferences (like language or theme settings) to provide a more personalized experience.</p>
                </SubSection>
                <SubSection title="Social Media Cookies">
                  <p>If our site integrates with social media platforms (e.g., a “Share” button), those services might set third-party cookies that we do not control.</p>
                </SubSection>
              </Section>

              <Section title="Cookies on Our Site">
                <p>Here is an illustrative overview of cookies you may encounter:</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong>Sariki Session Cookie (Essential):</strong> Expires when you close your browser.</li>
                  <li><strong>Consent Cookie (Essential):</strong> Remembers your cookie consent preferences.</li>
                  <li><strong>Google Analytics (Analytics):</strong> Third-party cookies for site usage statistics.</li>
                  <li><strong>LinkedIn Insight Tag (Analytics/Marketing):</strong> Third-party cookies to understand traffic from LinkedIn.</li>
                  <li><strong>Cloudflare Cookie (Essential):</strong> Used for security to identify trusted traffic.</li>
                </ul>
              </Section>

              <Section title="Your Consent and Choices">
                <p>When you first visit, a cookie banner will allow you to accept all cookies or manage your preferences. You can change your choices at any time via our Cookie Settings tool or your browser settings.</p>
                <SubSection title="Browser Settings">
                  <p>Most web browsers let you control cookies through their settings. Be aware that disabling all cookies may impact site functionality.</p>
                </SubSection>
                <SubSection title="Do Not Track (DNT)">
                  <p>Our site responds to Global Privacy Control (GPC) signals as it relates to CCPA opt-outs. For other DNT signals, we recommend using our consent tool for a reliable outcome.</p>
                </SubSection>
                <SubSection title="Opt-Out Mechanisms">
                  <p>You can opt out of Google Analytics via their browser add-on and manage advertising cookies through industry opt-out sites like the Network Advertising Initiative or Digital Advertising Alliance.</p>
                </SubSection>
              </Section>

              <Section title="Third-Party Cookies and Tracking">
                <p>Some cookies are placed by third parties. We vet our partners but encourage you to read their privacy policies to understand how they use data. We do not have direct control over how third-party cookies function once set.</p>
              </Section>

              <Section title="Changes to This Cookie Policy">
                <p>We may update this policy to reflect changes in technology, law, or our business. We will notify you of significant changes by updating the effective date and, if substantial, by displaying a notice on our website.</p>
              </Section>

              <Section title="Contact Us">
                <p>If you have any questions or concerns about our use of cookies, please contact us:</p>
                <div className="mt-4 p-6 bg-slate-800/50 rounded-lg border border-purple-500/20">
                  <p className="font-semibold">Sariki Technologies – Privacy Team</p>
                  <p>Email: <a href="mailto:privacy@sarikitechnologies.com" className="text-purple-300 hover:underline">privacy@sarikitechnologies.com</a></p>
                  <p>Address: APIS IT Incubation Centre, Hill No - 03, Sunrise Startup Village Rd, Pedda Rushikonda, Visakhapatnam, Andhra Pradesh 530048</p>
                  <p>You can also use the contact form on our website.</p>
                </div>
              </Section>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CookiePolicyPage;