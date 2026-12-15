import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Download, FileText, Briefcase, GraduationCap, Award, CheckCircle, Sparkles } from 'lucide-react';
import cvPdf from '../info/youssefcv.pdf';

const experienceList = [
  {
    role: 'Full Stack Web Developer & Graphic Designer',
    company: 'Independent & Production Projects',
    period: '2023 - Present',
    description: '3 years of hands-on experience building full-stack web applications, e-commerce stores, responsive React & Next.js apps, and visual graphic branding.',
    highlights: [
      'Engineered production web platforms including Sugarwise World and JOO Store',
      'Developed 2D/3D CSS animations and Next.js full-stack solutions',
      'Designed vector branding artboards, logos, and UI layout systems',
    ],
  },
  {
    role: 'Frontend & UI Developer',
    company: 'Web Application Projects',
    period: '2021 - 2023',
    description: 'Constructed responsive user interfaces, Bootstrap web portals, and custom CSS animations for client applications.',
    highlights: [
      'Built Future House architecture showcase with Bootstrap 4 & JS',
      'Created Clothes Anime web storefront with CSS 3D transforms',
    ],
  },
];

const educationList = [
  {
    degree: "Bachelor's Degree in Technology (Programming Specialization)",
    institution: 'Higher Technological Institute in Beni Suef',
    period: '2022 – 2026',
    grade: 'Distinction (Grade: Excellent)',
    rank: 'Ranked 9th in Programming Department',
    details: 'Focused on Software Engineering, Web Development, Algorithms, Database Management, and UI/UX Design.',
  },
];

const Resume = () => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadCV = () => {
    confetti({
      particleCount: 150,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#FF3D8B', '#8B5CF6', '#FF9A3D', '#ffffff'],
    });

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 5000);
  };

  return (
    <section id="resume" className="py-24 relative z-10 overflow-hidden">
      <div className="aurora-blob w-[400px] h-[400px] bg-accent2/20 left-1/4 top-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mediumBrown/40 border border-cream/15 text-cream text-xs font-bold uppercase tracking-widest animate-float">
            <FileText className="w-4 h-4 text-accent" />
            <span>Official Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Interactive <span className="text-gradient">CV &amp; Qualifications</span>
          </h2>
          <p className="text-base sm:text-lg text-cream/60 leading-relaxed">
            3 Years of web development and graphic design experience backed by academic distinction from HTI Beni Suef.
          </p>
        </motion.div>

        {/* DOWNLOAD CV CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card p-8 sm:p-10 rounded-3xl mb-16 max-w-3xl mx-auto text-center preserve-3d border-glow-pulse"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-cream mb-3 flex items-center justify-center gap-2">
            <span>Get My Official CV</span>
            <Sparkles className="w-5 h-5 text-accent3 animate-pulse" />
          </h3>
          <p className="text-cream/60 text-sm mb-8 max-w-xl mx-auto">
            Download Youssef Wahed Khattab&apos;s CV as a PDF file (
            <code className="text-cream bg-black/50 px-2 py-0.5 rounded border border-cream/15 font-mono">youssefcv.pdf</code>
            ).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={cvPdf}
              download="youssefcv.pdf"
              onClick={handleDownloadCV}
              id="download-cv-btn"
              className="btn-shine group relative inline-flex items-center gap-3 px-9 py-4 rounded-2xl bg-accent-gradient text-accentContrast font-bold text-base shadow-glow-accent hover:-translate-y-1 hover:brightness-110 active:translate-y-0 transition-all duration-300 preserve-3d cursor-pointer"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              <span>Download CV PDF</span>
            </a>
          </div>

          {downloadSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 inline-flex items-center gap-2 text-emerald-500 font-medium text-xs sm:text-sm bg-emerald-500/10 px-5 py-2.5 rounded-full border border-emerald-500/40 shadow-lg"
            >
              <CheckCircle className="w-4 h-4" />
              <span>youssefcv.pdf downloaded successfully!</span>
            </motion.div>
          )}
        </motion.div>

        {/* Academic & Experience Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold text-cream flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-accent-gradient shadow-glow-accent">
                <GraduationCap className="w-6 h-6 text-accentContrast" />
              </div>
              <span>Higher Education &amp; Distinction</span>
            </h3>

            <div className="space-y-6">
              {educationList.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="glass-card p-6 sm:p-8 rounded-3xl hover:-translate-y-1 preserve-3d space-y-4 group"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-mediumBrown/50 border border-cream/15 text-cream text-xs font-mono">
                      {edu.period}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-500 text-xs font-bold group-hover:scale-105 transition-transform">
                      {edu.grade}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-extrabold text-cream group-hover:text-accent transition-colors">{edu.degree}</h4>
                    <p className="text-sm font-semibold text-cream/75 mt-1">{edu.institution}</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/40 border border-cream/10 text-xs text-cream/85 flex items-center gap-3 shadow-inner">
                    <Award className="w-5 h-5 text-accent3 flex-shrink-0 animate-pulse" />
                    <span><strong>Department Rank:</strong> {edu.rank}</span>
                  </div>

                  <p className="text-xs text-cream/60 leading-relaxed">{edu.details}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold text-cream flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-accent-gradient shadow-glow-accent">
                <Briefcase className="w-6 h-6 text-accentContrast" />
              </div>
              <span>Web &amp; Design Experience (3 Years)</span>
            </h3>

            <div className="space-y-6">
              {experienceList.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="glass-card p-6 sm:p-8 rounded-3xl hover:-translate-y-1 group preserve-3d"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg sm:text-xl font-bold text-cream group-hover:text-accent transition-colors">
                      {exp.role}
                    </h4>
                    <span className="px-3 py-1 rounded-full bg-cream/10 border border-cream/15 text-cream text-xs font-mono">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-cream/65 mb-3">{exp.company}</p>
                  <p className="text-xs sm:text-sm text-cream/75 leading-relaxed mb-4">{exp.description}</p>

                  <ul className="space-y-1.5 border-t border-cream/10 pt-3">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-cream/65 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover:scale-125 transition-transform"></span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Resume;
