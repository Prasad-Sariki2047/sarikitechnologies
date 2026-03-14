import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const TermsOfServicePage = () => {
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
        <title>Terms of Service - Sariki Technologies</title>
        <meta name="description" content="Read the Terms of Service for Sariki Technologies website and services." />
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
                Terms of Service
              </h1>
              <p className="text-gray-400">Last Updated: September 29, 2025</p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <Section title="Welcome to Sariki Technologies!">
                <p>
                  These Terms of Service (“Terms”) govern your access to and use of the Sariki Technologies website and any related services, platforms, or applications (collectively, the “Services”). Sariki Technologies (“Sariki,” “we,” or “us”) provides data intelligence and civic tech solutions across governance, agriculture, education, and public sector operations. By accessing or using our Services, you (“you” or “User”) agree to be bound by these Terms, as well as our Privacy Policy and Cookie Policy, which are incorporated herein by reference. If you do not agree with these Terms, please do not use our Services.
                </p>
                <p>
                  Please read these Terms carefully. They contain important information about your rights and responsibilities, as well as disclaimers and limitations of liability. If you are using the Services on behalf of an organization, you represent that you have the authority to accept these Terms on that organization’s behalf.
                </p>
              </Section>

              <Section title="1. Acceptance of Terms">
                <p>
                  By accessing, browsing, or using our website or Services, you acknowledge that you have read and understood these Terms and agree to abide by them. If you create an account or use any of our tools, you may be required to explicitly agree to these Terms (for example, by clicking “I Agree” during registration). Even if not, your continued use of the Services constitutes acceptance of these Terms and any updates we make to them.
                </p>
                <p>
                  We may update these Terms from time to time. If we make material changes, we will notify users by posting the revised Terms on our site and updating the “Last Updated” date above. In some cases, we may also provide additional notice (such as via email or a pop-up notice on the site). Continued use of the Services after changes become effective means you accept the revised Terms. If you do not agree to the updated Terms, you must stop using the Services.
                </p>
              </Section>

              <Section title="2. Eligibility and Accounts">
                <SubSection title="2.1 Eligibility:">
                  <p>
                    You must be at least 18 years old (or the age of legal majority in your jurisdiction) to use our Services. By using the Services, you represent and warrant that you are legally capable of entering into a binding contract with us and that all information you provide is accurate and up-to-date. If you are using the Services on behalf of a company or other entity, you further represent that you have authority to bind that entity to these Terms, and “you” will refer to both you (the individual user) and that entity.
                  </p>
                </SubSection>
                <SubSection title="2.2 User Accounts:">
                  <p>
                    Some features of our Services may require you to create a user account (e.g., to access advanced data tools or save preferences). Creating an account is optional for basic site browsing, but if you choose to register:
                  </p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>You must provide truthful, accurate, and complete information during registration and keep it updated. Do not impersonate anyone or use false details.</li>
                    <li>You are responsible for maintaining the confidentiality of your account login credentials. Do not share your username or password with others. You agree to notify us immediately at support@sarikitechnologies.com if you suspect any unauthorized access to or use of your account.</li>
                    <li>You are responsible for all activities that occur under your account. Sariki is not liable for any loss or damage arising from unauthorized use of your account if you fail to safeguard your credentials.</li>
                    <li>We reserve the right to suspend or terminate any account that we suspect is being used in violation of these Terms or any applicable law, or if the account is inactive for an extended period. If we terminate your account for violations, you may be barred from re-registering without our permission.</li>
                  </ul>
                </SubSection>
              </Section>

              <Section title="3. Scope of Services">
                <p>
                  Sariki provides a range of data intelligence services through our platform. These Services may include informational content on our website, software tools for data analysis, dashboards, APIs, and interactive features that allow you to visualize or interact with data relevant to public sector and civic projects. We continuously improve our offerings, and the form and nature of the Services may change from time to time. We may also discontinue or impose limits on certain features. We will try to inform you of any major changes that could significantly affect your use of the Services.
                </p>
                <p>
                  Unless otherwise agreed in writing, use of the Services is provided for your internal business or personal purposes. You agree not to misuse any part of the Services or use them in any way that harms us or anyone else.
                </p>
              </Section>

              <Section title="4. Acceptable Use and User Conduct">
                <p>
                  We expect users to use our Services responsibly and lawfully. By using the Services, you agree to the following rules of conduct:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong>Lawful Purposes Only:</strong> You will not use the Services for any purpose that is illegal or prohibited by these Terms. You agree to comply with all applicable laws and regulations in connection with your use of the Services.</li>
                  <li><strong>No Unauthorized Access or Abuse:</strong> You will not attempt to interfere with or disrupt the integrity or performance of the Services. This includes not engaging in activities like: hacking or breaching security measures, introducing malware (viruses, worms, etc.), launching denial-of-service attacks, or attempting to gain unauthorized access to any accounts, systems, or networks related to the Services.</li>
                  <li><strong>Accuracy of Data Inputs:</strong> If the Services allow you to input or upload data (for example, uploading datasets or posting content on a forum), you represent that you have the right to do so and that such data does not violate any laws or third-party rights. Do not upload confidential personal data or sensitive information unless you have consent or it’s permitted by law. You are solely responsible for any content or data you contribute.</li>
                  <li><strong>No Violation of Others’ Rights:</strong> You will not use the Services to harass, defame, stalk, threaten, or otherwise violate the legal rights (such as rights of privacy and publicity) of others. You will not submit or transmit content that is offensive, obscene, libelous, or that infringes any patent, trademark, trade secret, copyright, or other intellectual property or proprietary rights of any party.</li>
                  <li><strong>Prohibited Content:</strong> You agree not to upload, post, or share any content that: (i) is unlawful, harmful, or fraudulent; (ii) contains nudity, graphic or gratuitous violence, or exploits minors; (iii) promotes discrimination, bigotry, racism, hatred, harassment, or harm against any individual or group; or (iv) contains spam, advertising, or solicitation unrelated to the purpose of the Services.</li>
                  <li><strong>No Reverse Engineering or Misuse:</strong> You will not decompile, reverse engineer, or disassemble any aspect of our Services, nor will you attempt to derive the source code or underlying ideas or algorithms of any part of the Services (except to the limited extent that applicable law permits such activities notwithstanding this limitation). You will not use any automated system (like bots, scrapers, or spiders) to access the Services for any purpose without our prior written permission, nor will you try to overload or flood our systems.</li>
                  <li><strong>Fair Usage:</strong> If we provide APIs or data feeds, you will comply with any usage guidelines or rate limits we specify. We reserve the right to monitor usage and throttle or disable access if we suspect abuse or excessive usage that threatens the stability of our Services for others.</li>
                </ul>
                <p>
                  We reserve the right to investigate any suspected breaches of this section and may report any unlawful activity to law enforcement or take legal action, if necessary. If you violate any of the above rules, we may terminate or suspend your account or access to the Services immediately, under Section 8 below.
                </p>
              </Section>

              <Section title="5. User Content and Intellectual Property">
                <SubSection title="5.1 Your Content:">
                  <p>
                    If our Services allow you to submit or upload content (such as data sets, text, images, or feedback), you retain any ownership rights you have in that content. By providing content through our Services, you grant Sariki a non-exclusive, worldwide, royalty-free license to use, host, store, reproduce, modify (for formatting or technical purposes, for example), and display your content solely for the purpose of operating and improving the Services and as otherwise permitted by our agreements. We will not share your uploaded proprietary data with other users or third parties except as permitted by you or required by law. You are responsible for ensuring you have all necessary rights to the content you upload and that our use of it as described will not violate any third-party rights.
                  </p>
                </SubSection>
                <SubSection title="5.2 Our Intellectual Property:">
                  <p>
                    The Services and all materials therein, including but not limited to software, algorithms, designs, text, graphics, logos, videos, data compilations, and content created by us (collectively, “Sariki Content”), are the property of Sariki Technologies or our licensors and are protected by intellectual property laws. Sariki retains all rights, title, and interest in and to the Sariki Content and Services.
                  </p>
                  <p>
                    We grant you a limited, revocable, non-transferable, non-exclusive license to access and use the Services and Sariki Content for your own internal use, in accordance with these Terms. You may not copy, reproduce, distribute, publicly display, or create derivative works from our content without our prior written consent, unless such actions are expressly permitted by law or by an open license we have provided (for example, certain open data or open source code may be offered under its own license terms). Any unauthorized use of Sariki Content is strictly prohibited and may result in termination of the license and legal action.
                  </p>
                </SubSection>
                <SubSection title="5.3 Trademarks:">
                  <p>
                    “Sariki Technologies,” our logo, and any product or service names or slogans that appear on the Services are trademarks or service marks of Sariki or our partners. You are not permitted to use these trademarks without our prior written consent. All third-party trademarks referenced in our Services (for example, the names of software, organizations, or data sources) remain the property of their respective owners and are used for identification purposes only; use of them does not imply endorsement or affiliation.
                  </p>
                </SubSection>
                <SubSection title="5.4 Feedback:">
                  <p>
                    We welcome feedback, suggestions, or ideas about our Services (“Feedback”). If you choose to submit Feedback to us, you agree that we are free to use it (or not use it) without any restriction or compensation to you. By submitting Feedback, you grant us a perpetual, sublicensable license to use, modify, and incorporate your Feedback into our products or services.
                  </p>
                </SubSection>
              </Section>

              <Section title="6. Privacy and Data Protection">
                <p>
                  Your privacy is important to us. Our Privacy Policy (available above in this document) explains how we collect, use, and protect your personal data when you use our Services. By using the Services, you acknowledge that you have read and understood our Privacy Policy. In particular, you understand that through your use of the Services, you consent to the collection and use of information as set forth in the Privacy Policy, including the transfer of this information to other countries for storage, processing, and use by Sariki.
                </p>
                <p>
                  If you use our Services to process personal data of third parties (for example, if you input data sets that contain personal information), you must ensure you have all necessary rights or consents to do so. You agree not to upload personal data to our platform unless it is necessary for using the Services and you have a legal basis to process that data. We act as a data processor for any personal data you upload to our platform in the context of providing the Service to you, and you remain the data controller responsible for that data. Refer to our Data Processing Agreement (if applicable) or contact us for more information on how we handle such data in compliance with regulations like GDPR.
                </p>
              </Section>

              <Section title="7. Third-Party Services and Links">
                <p>
                  Our Services may contain links to third-party websites, resources, or services that are not owned or controlled by Sariki. For example, we may link to government open data portals, partner sites, or display content (like maps or analytics) provided by third-party tools. Additionally, we might integrate third-party services to enhance our own (such as an embedded analytics tool or a social media sharing feature).
                </p>
                <p>
                  Please note: When you access third-party services, you do so at your own risk. These third-party websites or services have their own terms and privacy policies, which may differ from ours. We do not endorse, and we are not responsible for, any third-party content, operations, or practices. Sariki shall not be liable for any damage or loss caused or alleged to be caused by or in connection with your use of any third-party websites or services.
                </p>
                <p>
                  If you use any third-party applications or platforms in conjunction with our Services (for example, using a third-party login or integrating with a civic data platform via our API), you are responsible for complying with the third party’s terms of use in addition to ours.
                </p>
              </Section>

              <Section title="8. Termination and Suspension">
                <SubSection title="8.1 By You:">
                  <p>
                    You may stop using our Services at any time. If you have an account, you can choose to deactivate or delete it (through the account settings or by contacting us). Terminating your account will mean you can no longer access certain Services that require login. Keep in mind, some residual data may be retained as per our Privacy Policy (for example, for legal compliance or backup purposes).
                  </p>
                </SubSection>
                <SubSection title="8.2 By Us:">
                  <p>
                    We reserve the right to suspend or terminate your access to the Services (or any portion thereof) at our discretion, with or without notice, if we believe you have violated these Terms or you pose a security, legal, or business risk to Sariki or other users. For example, if you materially breach the Acceptable Use policy (Section 4) or infringe intellectual property rights, we may disable your account or access. In less severe cases, we may provide you with a warning or opportunity to remedy the violation before taking such action (but we are not obligated to do so).
                  </p>
                  <p>
                    We also reserve the right to terminate the Services or any part of them, or terminate these Terms as applied to you, for convenience (for example, if we discontinue the website or a particular feature). If we do so, we will attempt to provide reasonable advance notice to users.
                  </p>
                </SubSection>
                <SubSection title="8.3 Effect of Termination:">
                  <p>
                    Upon termination of your access or account, whether by you or us, your right to use the Services will immediately cease. You should promptly export any data you have stored on the Services that you may need (if applicable) because after termination we may delete your account and data. Sections of these Terms that by their nature should survive termination (such as ownership, indemnification, warranty disclaimers, limitations of liability, and governing law) will continue to apply even after termination.
                  </p>
                </SubSection>
              </Section>

              <Section title="9. Disclaimers of Warranties">
                <SubSection title="Use at Your Own Risk:">
                  <p>
                    The Services are provided on an “AS IS” and “AS AVAILABLE” basis. To the fullest extent permitted by law, Sariki disclaims all warranties, express or implied, in connection with the Services and your use of them.
                  </p>
                  <p>
                    We make no warranty that the Services will meet your requirements or expectations, or that they will always be available, uninterrupted, timely, secure, or error-free. While we strive for accuracy and reliability, we do not guarantee that any data, analytics, or content provided through the Services is complete, correct, or up-to-date.
                  </p>
                </SubSection>
                <SubSection title="No Professional Advice:">
                  <p>
                    The information and insights provided by our data intelligence Services are for general informational purposes. We are not offering legal, financial, or professional advice via the Services. Decisions that you make based on any data or analysis from our Services are your sole responsibility. Always exercise independent judgment and, if needed, seek professional advice tailored to your situation.
                  </p>
                </SubSection>
                <SubSection title="Third-Party Data and Services:">
                  <p>
                    Any third-party content or integrations are outside of our control and are provided without any warranties by us. We do not warrant or support third-party services (for example, if our platform integrates with a government database or external API, we cannot guarantee the availability or accuracy of data from that external source).
                  </p>
                </SubSection>
                <SubSection title="Implied Warranties:">
                  <p>
                    We expressly disclaim any and all implied warranties or conditions, including any implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement. For example, we do not guarantee that the Services will be suitable for your specific needs or that using the Services will give you any particular results in your governance or civic projects.
                  </p>
                  <p>
                    Some jurisdictions do not allow the exclusion of certain warranties, so some of the above disclaimers may not apply to you. In such cases, our warranties are limited to the minimum extent permitted by applicable law.
                  </p>
                </SubSection>
              </Section>

              <Section title="10. Limitation of Liability">
                <p>
                  To the maximum extent permitted by law, Sariki Technologies and its officers, directors, employees, agents, and affiliates shall not be liable for any indirect, incidental, special, consequential, or exemplary damages arising out of or in connection with your use of (or inability to use) the Services. This includes, without limitation, any loss of profits, loss of data, business interruption, computer damage, or system failure, or the cost of substitute services, or any damages for personal or bodily injury or emotional distress, whether in an action in contract, tort (including negligence), equity, or otherwise, even if we have been advised of the possibility of such damages.
                </p>
                <p>
                  In particular, Sariki will not be liable for any damages resulting from:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>The use or the inability to use the Services.</li>
                  <li>Any act or content of any third party on the Services (e.g., offensive or illegal conduct of other users or third parties).</li>
                  <li>Unauthorized access, use, or alteration of your transmissions or content.</li>
                  <li>Your reliance on data or information provided through the Services (for example, using our analytics for critical decisions without independent verification).</li>
                </ul>
                <SubSection title="Maximum Liability:">
                  <p>
                    To the extent that any liability is not legally excludable, the total liability of Sariki and its affiliates to you for all claims arising out of or related to the use of the Services or these Terms shall not exceed the amount you paid to us (if any) for the specific Service in question in the 12 months before the event giving rise to liability, or one hundred U.S. dollars (USD $100), whichever is greater. If you have not paid any fees (for example, if you are a free user of the site), Sariki’s total liability to you shall be limited to USD $100.
                  </p>
                  <p>
                    Because some jurisdictions do not allow the exclusion or limitation of liability for consequential or incidental damages, some of the above limitations may not fully apply to you. In such jurisdictions, our liability is limited to the greatest extent allowed by law.
                  </p>
                </SubSection>
              </Section>

              <Section title="11. Indemnification">
                <p>
                  You agree to indemnify, defend, and hold harmless Sariki Technologies and its officers, directors, employees, and agents from and against any and all losses, liabilities, claims, demands, damages, expenses, or costs (“Claims”), including reasonable attorneys’ fees, arising out of or related to:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>Your Use of the Services: Any content you submit, post, or upload to the Services, and your activities in connection with the Services.</li>
                  <li>Violation of Terms: Your violation of these Terms or any applicable law or regulation.</li>
                  <li>Violation of Rights: Your violation of any rights of another party, including any intellectual property, privacy, publicity, or other proprietary rights.</li>
                  <li>Misuse: Any misuse of the Services, including any actions taken by someone using your account (unless such use was the result of our negligence or wrongdoing).</li>
                </ul>
              </Section>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TermsOfServicePage;