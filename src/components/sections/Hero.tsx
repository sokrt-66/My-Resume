import { motion } from 'framer-motion';
import { Github, Mail, ChevronDown } from 'lucide-react';
import { person } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

export default function Hero() {
  const { setActiveSection } = usePortfolioStore();

  const scrollToAbout = () => {
    setActiveSection('about');
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden texture-overlay"
    >
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-forest/10 to-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-gold/10 to-forest/10 rounded-full blur-3xl" />
        </div>
        {/* Subtle pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #2D4A3E 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Name */}
          <motion.h1
            className="text-6xl sm:text-8xl font-serif font-bold mb-6 tracking-tight"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-forest">{person.name}</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            className="text-xl sm:text-2xl text-forest/60 mb-6 font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {person.title}
          </motion.p>

          {/* Divider */}
          <motion.div
            className="w-24 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-6"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 96 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          />

          {/* Bio */}
          <motion.p
            className="text-forest/50 max-w-2xl mx-auto mb-12 leading-relaxed text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {person.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <button
              onClick={scrollToAbout}
              className="px-10 py-4 bg-forest text-white font-medium rounded-full hover:bg-forest-light transition-all duration-300 shadow-elegant hover:shadow-lift"
            >
              查看我的作品
            </button>
            <a
              href={`mailto:${person.email}`}
              className="px-10 py-4 border-2 border-forest text-forest font-medium rounded-full hover:bg-forest hover:text-white transition-all duration-300"
            >
              联系我
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center space-x-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white rounded-full shadow-soft hover:shadow-elegant text-forest hover:text-accent transition-all duration-300"
            >
              <Github size={24} />
            </a>
            <a
              href={`mailto:${person.email}`}
              className="p-4 bg-white rounded-full shadow-soft hover:shadow-elegant text-forest hover:text-accent transition-all duration-300"
            >
              <Mail size={24} />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <button
            onClick={scrollToAbout}
            className="animate-bounce"
          >
            <ChevronDown size={28} className="text-forest/30" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
