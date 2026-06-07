import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { awards } from '../../data/portfolio';

export default function Awards() {
  return (
    <section id="awards" className="py-24 bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-display font-bold mb-4">
            竞赛 <span className="text-gradient">奖项</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            在各类程序设计和网络安全竞赛中获得的荣誉
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Awards Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/30" />

          <div className="space-y-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-5 h-5 bg-primary rounded-full border-4 border-dark-card shadow-lg shadow-primary/50" />

                {/* Year badge */}
                <div className="absolute left-0 w-14 h-14 bg-dark-bg border border-dark-border rounded-xl flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">{award.year}</span>
                </div>

                {/* Award card */}
                <div className="bg-dark-bg rounded-xl p-6 border border-dark-border hover:border-primary/50 transition-colors">
                  <div className="flex items-start">
                    <div className="p-2 bg-primary/20 rounded-lg mr-4 flex-shrink-0">
                      <Trophy size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{award.title}</h3>
                      {award.description && (
                        <p className="text-gray-400 text-sm">{award.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
