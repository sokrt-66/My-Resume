import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { awards } from '../../data/portfolio';

export default function Awards() {
  return (
    <section id="awards" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-serif font-bold mb-6 text-forest">
            竞赛 <span className="text-accent">奖项</span>
          </h2>
          <p className="text-forest/50 max-w-2xl mx-auto text-lg">
            在各类程序设计和网络安全竞赛中获得的荣誉
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-forest via-accent to-gold mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Awards Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-forest via-accent to-gold/30" />

          <div className="space-y-10">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-24"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-5 h-5 bg-accent rounded-full border-4 border-white shadow-soft" />

                {/* Year badge */}
                <div className="absolute left-0 w-14 h-14 bg-cream-100 border border-cream-200 rounded-xl flex items-center justify-center">
                  <span className="text-lg font-serif font-bold text-forest">{award.year}</span>
                </div>

                {/* Award card */}
                <div className="bg-cream-50 rounded-xl p-6 border border-cream-200 hover:shadow-elegant transition-all duration-500">
                  <div className="flex items-start">
                    <div className="p-3 bg-gold/10 rounded-lg mr-4 flex-shrink-0">
                      <Trophy size={22} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-semibold text-forest mb-1">{award.title}</h3>
                      {award.description && (
                        <p className="text-forest/50 text-sm">{award.description}</p>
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
