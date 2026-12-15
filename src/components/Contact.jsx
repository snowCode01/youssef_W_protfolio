import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Github, Linkedin, CheckCircle2, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const socialLinks = [
    { name: 'GitHub', icon: <Github className="w-5 h-5" />, href: 'https://github.com/snowCode01' },
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/youssef-w-khattab-a74592374/' },
  ];

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl bg-black/50 border border-cream/15 text-cream placeholder-cream/35 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all shadow-inner';

  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden">
      <div className="aurora-blob w-[420px] h-[420px] bg-accent3/15 -right-28 bottom-0" />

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
            <MessageSquare className="w-4 h-4 text-accent" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Let&apos;s Connect &amp; <span className="text-gradient">Collaborate</span>
          </h2>
          <p className="text-base sm:text-lg text-cream/60 leading-relaxed">
            Reach out for web development projects, Next.js applications, graphic design artboards, or full-time opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left Column: Contact Details & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="glass-card p-8 rounded-3xl space-y-6 preserve-3d">
              <h3 className="text-2xl font-bold text-cream">Contact Information</h3>
              <p className="text-sm text-cream/60 leading-relaxed">
                Feel free to reach out via phone, email, or message. I respond promptly to inquiries.
              </p>

              <div className="space-y-4 pt-2">

                {/* Email */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-cream/10">
                  <div className="p-3 rounded-xl bg-accent-gradient text-accentContrast shadow-glow-accent">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-cream/45 uppercase font-mono tracking-wider block">Email Address</span>
                    <a href="mailto:youssefforbusiness2@gmail.com" className="text-sm font-semibold text-cream hover:text-accent transition-colors break-all">
                      youssefforbusiness2@gmail.com
                    </a>
                  </div>
                </div>

                {/* Contact Number */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-cream/10">
                  <div className="p-3 rounded-xl bg-accent-gradient text-accentContrast shadow-glow-accent">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-cream/45 uppercase font-mono tracking-wider block">Contact Phone Number</span>
                    <a href="tel:01153873586" className="text-sm font-semibold text-cream hover:text-accent transition-colors">
                      01153873586
                    </a>
                  </div>
                </div>

                {/* Residence Location */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-cream/10">
                  <div className="p-3 rounded-xl bg-accent-gradient text-accentContrast shadow-glow-accent">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-cream/45 uppercase font-mono tracking-wider block">Residence</span>
                    <span className="text-sm font-semibold text-cream">Cairo, Egypt</span>
                  </div>
                </div>

              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-cream/10">
                <span className="text-xs font-semibold text-cream/50 uppercase tracking-wider block mb-4">
                  Social Channels &amp; Repositories
                </span>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl glass-card text-cream hover:bg-accent-gradient hover:text-accentContrast hover:border-accent/50 hover:-translate-y-1 hover:scale-110 transition-all duration-300"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 sm:p-10 rounded-3xl preserve-3d">
              <h3 className="text-2xl font-bold text-cream mb-6">Send Youssef a Message</h3>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-500 text-sm flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Thank you! Your message has been received. Youssef will get back to you shortly.</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-cream/60">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Sarah Mohamed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-cream/60">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. sarah@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label htmlFor="contact-subject" className="text-xs font-semibold uppercase tracking-wider text-cream/60">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="e.g. Web Development or Graphic Design Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={inputClass}
                  />
                </div>

                {/* Message Textarea */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-cream/60">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    required
                    placeholder="Describe your project, timeline, or idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  id="contact-submit-btn"
                  className="w-full py-4 rounded-xl bg-accent-gradient text-accentContrast font-bold text-base shadow-glow-accent hover:-translate-y-1 hover:brightness-110 active:translate-y-0 transition-all duration-300 preserve-3d flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-accentContrast border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
