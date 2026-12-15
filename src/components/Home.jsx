import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Globe, Sparkles, Terminal } from 'lucide-react';

const youssefImg = './youssef.webp';

const stats = [
  { value: '3+', label: 'Years Web Exp', long: false },
  { value: 'Distinction', label: 'HTI Beni Suef', long: true },
  { value: '9th', label: 'In Department', long: false },
];

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden z-10"
    >
      {/* Ambient colour glow */}
      <div className="aurora-blob w-[420px] h-[420px] bg-accent/25 -top-24 -left-24" />
      <div className="aurora-blob w-[380px] h-[380px] bg-accent2/20 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-cream text-xs sm:text-sm font-medium tracking-wide">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Web &amp; Graphic Design Projects</span>
              <Sparkles className="w-4 h-4 text-accent ml-1 animate-pulse" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08]">
              Hi, I&apos;m <span className="text-gradient">Youssef Wahed</span> <br />
              Khattab
            </h1>

            {/* Subheading Description */}
            <p className="text-lg sm:text-xl text-cream/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Full Stack Web Developer &amp; Graphic Designer with{' '}
              <strong className="font-semibold text-cream">3 Years of Hands-on Web Field Experience</strong>.
              Specializing in modern web applications, Next.js, React, Tailwind CSS, and visual brand identity design.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-accent-gradient text-accentContrast font-bold text-base shadow-glow-accent hover:-translate-y-1 hover:brightness-110 active:translate-y-0 transition-all duration-300"
              >
                <span>View Portfolio Projects</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl glass-card text-cream font-semibold text-base hover:-translate-y-1 hover:border-accent/50 transition-all duration-300"
              >
                <Terminal className="w-5 h-5 text-accent" />
                <span>Get In Touch</span>
              </a>
            </div>

            {/* Micro Stats Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-8 border-t border-cream/10 max-w-lg mx-auto lg:mx-0">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-3 rounded-xl text-center min-w-0 flex flex-col items-center justify-center"
                >
                  <span
                    className={`block font-extrabold text-cream font-mono leading-tight break-words ${
                      stat.long
                        ? 'text-sm sm:text-lg tracking-tight'
                        : 'text-2xl sm:text-3xl'
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="text-[11px] sm:text-xs text-cream/55 mt-0.5 leading-tight">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Central Profile Picture with 3D Orbital Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center relative min-h-[420px] sm:min-h-[500px]"
          >
            {/* Ambient Background Glow behind profile */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-accent/35 via-accent2/25 to-accent3/20 blur-3xl -z-10 animate-pulse-glow"></div>

            {/* Main Orbital System Container */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center preserve-3d">

              {/* ORBITAL RING 1 (Inner Ring) */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/35 animate-orbit-1 pointer-events-none preserve-3d shadow-glow-accent">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-accent-gradient shadow-glow-accent flex items-center justify-center">
                  <Code2 className="w-3.5 h-3.5 text-accentContrast" />
                </div>
              </div>

              {/* ORBITAL RING 2 (Middle Ring) */}
              <div className="absolute -inset-6 sm:-inset-8 rounded-full border-2 border-solid border-accent2/45 animate-orbit-2 pointer-events-none preserve-3d">
                <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-8 h-8 rounded-full bg-accent2 shadow-glow flex items-center justify-center">
                  <Globe className="w-4 h-4 text-accentContrast animate-spin-slow" />
                </div>
              </div>

              {/* ORBITAL RING 3 (Outer Ring) */}
              <div className="absolute -inset-12 sm:-inset-16 rounded-full border border-dotted border-accent3/40 animate-orbit-3 pointer-events-none preserve-3d">
                <div className="absolute -bottom-4 left-1/3 w-9 h-9 rounded-full bg-accent3 shadow-glow flex items-center justify-center border-2 border-black/20">
                  <Cpu className="w-4 h-4 text-accentContrast" />
                </div>
              </div>

              {/* Central Circular Profile Picture Container */}
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full p-2 bg-gradient-to-br from-accent via-accent2 to-accent3 shadow-3d hover:shadow-3d-hover transition-all duration-500 group overflow-hidden cursor-pointer preserve-3d">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-darkBrown flex items-center justify-center border border-cream/15">
                  <img
                    src={youssefImg}
                    alt="Youssef Wahed Khattab - Profile Photo"
                    width="1100"
                    height="1650"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-3 px-4 py-1.5 rounded-full bg-black/75 border border-cream/20 text-cream text-xs font-semibold backdrop-blur-md shadow-lg group-hover:-translate-y-1 transition-transform">
                    Youssef Wahed
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Home;
