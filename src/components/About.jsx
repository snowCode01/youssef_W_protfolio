import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, Award, Compass, GraduationCap, Maximize2 } from 'lucide-react';
import Modal from './Modal';
import certFrontEnd from '../Images/youssef wahed FrontEnd.webp';
import certBackEnd from '../Images/Youssef Waheed BackEnd.webp';
import certGraphic from '../Images/Youssef Wahed Hassan Graphic.webp';

const youssefImg = './youssef.webp';

const About = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const highlights = [
    {
      icon: <Layers className="w-6 h-6 text-accentContrast" />,
      title: 'Full Stack Web Dev',
      description: '3 years crafting responsive web apps with React, Next.js, Node, and Tailwind CSS.',
    },
    {
      icon: <Zap className="w-6 h-6 text-accentContrast" />,
      title: 'Graphic Design Suite',
      description: 'Mastery of Photoshop, Illustrator, and InDesign for brand identity and visual UI/UX.',
    },
    {
      icon: <Award className="w-6 h-6 text-accentContrast" />,
      title: 'Academic Distinction',
      description: 'Graduated with Distinction, ranking 9th in the Programming Department at HTI Beni Suef.',
    },
  ];

  const certificates = [
    {
      title: 'Front-End Development Certification',
      issuer: 'Youssef Wahed Khattab',
      img: certFrontEnd,
      desc: 'Verified expertise in modern HTML5, CSS3, JavaScript, React, and responsive UI frameworks.',
    },
    {
      title: 'Back-End Development Certification',
      issuer: 'Youssef Wahed Khattab',
      img: certBackEnd,
      desc: 'Mastery of Node.js, RESTful API design, server architectures, and database management.',
    },
    {
      title: 'Graphic Design & UI Certification',
      issuer: 'Youssef Wahed Khattab',
      img: certGraphic,
      desc: 'Professional certification in visual graphics, branding, typography, and Adobe Photoshop/Illustrator.',
    },
  ];

  return (
    <section id="about" className="py-24 relative z-10 overflow-hidden">
      <div className="aurora-blob w-[380px] h-[380px] bg-accent2/20 top-10 -right-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mediumBrown/40 border border-cream/15 text-cream text-xs font-bold uppercase tracking-widest">
            <Compass className="w-4 h-4 text-accent" />
            <span>My Background &amp; Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About <span className="text-gradient">Youssef Wahed Khattab</span>
          </h2>
          <p className="text-base sm:text-lg text-cream/60 leading-relaxed">
            Combining 3 years of web engineering experience with creative graphic design precision to craft complete digital products.
          </p>
        </motion.div>

        {/* Bio & Profile Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">

          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-cream">
                Web Engineer &amp; Creative Designer
              </h3>
              <p className="text-cream/70 text-base sm:text-lg leading-relaxed">
                I am <strong className="text-cream font-semibold">Youssef Wahed Khattab</strong>, based in Cairo, Egypt.
                Over the past <strong className="text-cream font-semibold">3 years in the web field</strong>, I have designed
                and developed full-stack web applications, custom e-commerce stores, and high-impact graphic design branding.
              </p>
              <p className="text-cream/70 text-base sm:text-lg leading-relaxed">
                I hold a <strong className="text-cream font-semibold">Bachelor&apos;s Degree in Technology (Programming specialization)</strong> from
                the <strong className="text-cream font-semibold">Higher Technological Institute in Beni Suef (Class of 2022–2026)</strong>.
                I graduated with <strong className="text-cream font-semibold">Distinction</strong> and earned the{' '}
                <strong className="text-cream font-semibold">9th rank in my department</strong>.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-cream/10">
              {highlights.map((item, idx) => (
                <div key={idx} className="space-y-2 p-3 rounded-xl bg-black/40 border border-cream/10">
                  <div className="p-2 rounded-lg bg-accent-gradient w-fit shadow-glow-accent">{item.icon}</div>
                  <h4 className="font-semibold text-cream text-sm">{item.title}</h4>
                  <p className="text-xs text-cream/55 leading-normal">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Profile Photo Container */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 glass-card p-6 rounded-3xl flex flex-col justify-between preserve-3d"
          >
            <div className="relative w-full h-full min-h-[340px] rounded-2xl overflow-hidden border border-cream/10 group cursor-pointer shadow-2xl">
              <img
                src={youssefImg}
                alt="Youssef Wahed Khattab"
                width="1100"
                height="1650"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs font-mono text-accent3 uppercase tracking-widest mb-1">Full Stack &amp; Design</span>
                <h4 className="text-xl font-extrabold text-cream">Youssef Wahed Khattab</h4>
                <p className="text-xs text-cream/60">Higher Technological Institute in Beni Suef • 2022–2026</p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Verified Professional Certifications Showcase */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-cream flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-accent" />
                <span>Verified Certifications &amp; Credentials</span>
              </h3>
              <p className="text-sm text-cream/55">Professional specialization credentials in Front-End, Back-End, and Graphic Design.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                role="button"
                tabIndex={0}
                aria-label={`View ${cert.title}`}
                onClick={() => setSelectedCert(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-card p-4 rounded-2xl group preserve-3d flex flex-col justify-between cursor-pointer hover:border-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/60 border border-cream/10 mb-4 group-hover:border-accent/40 transition-colors">
                  <img
                    src={cert.img}
                    alt={cert.title}
                    width="1000"
                    height="707"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-accent-gradient text-accentContrast text-xs font-bold shadow-lg flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5" />
                      View Certificate
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-cream group-hover:text-accent transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-cream/55 leading-relaxed">{cert.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Popup */}
      <Modal
        open={!!selectedCert}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title || 'Certificate'}
      >
        {selectedCert && (
          <div className="space-y-4">
            <div className="relative w-full rounded-xl overflow-hidden bg-black border border-cream/10 shadow-2xl">
              <img
                src={selectedCert.img}
                alt={selectedCert.title}
                width="1000"
                height="707"
                loading="lazy"
                decoding="async"
                className="w-full h-auto max-h-[52vh] sm:max-h-[55vh] object-contain mx-auto"
              />
            </div>

            <div className="space-y-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-mediumBrown/60 border border-cream/15 text-cream text-[11px] font-mono">
                Verified Credential
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-cream">{selectedCert.title}</h3>
              <p className="text-xs text-cream/70 leading-relaxed">{selectedCert.desc}</p>
              <p className="text-[11px] text-cream/45 pt-1">Issued to: {selectedCert.issuer}</p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default About;
