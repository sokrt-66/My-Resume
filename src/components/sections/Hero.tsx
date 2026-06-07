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
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-bg to-primary/10">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px),
                             linear-gradient(to bottom, #fff 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Name */}
          <motion.h1
            className="text-5xl sm:text-7xl font-display font-bold mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="text-gradient">{person.name}</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            className="text-xl sm:text-2xl text-gray-300 mb-4 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {person.title}
          </motion.p>

          {/* Bio */}
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {person.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <button
              onClick={scrollToAbout}
              className="px-8 py-3 bg-gradient-to-r from-primary to-purple-600 text-white font-medium rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              查看更多
            </button>
            <a
              href={`mailto:${person.email}`}
              className="px-8 py-3 border border-dark-border text-gray-300 font-medium rounded-full hover:bg-dark-card hover:border-primary transition-all duration-300"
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
              className="p-3 bg-dark-card rounded-full hover:bg-primary/20 hover:text-primary transition-all duration-300 transform hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href={`mailto:${person.email}`}
              className="p-3 bg-dark-card rounded-full hover:bg-primary/20 hover:text-primary transition-all duration-300 transform hover:scale-110"
            >
              <Mail size={24} />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <button
            onClick={scrollToAbout}
            className="animate-bounce"
          >
            <ChevronDown size={32} className="text-gray-500" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
