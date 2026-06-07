import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Send } from 'lucide-react';
import { person } from '../../data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-cream-100">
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
            联系 <span className="text-accent">我</span>
          </h2>
          <p className="text-forest/50 max-w-2xl mx-auto text-lg">
            对我的作品感兴趣？期待与您取得联系
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-forest via-accent to-gold mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-2xl p-10 border border-cream-200 shadow-soft h-full">
              <h3 className="text-2xl font-serif font-bold text-forest mb-10">联系方式</h3>

              <div className="space-y-6">
                <a
                  href={`mailto:${person.email}`}
                  className="flex items-center p-5 bg-cream-50 rounded-xl hover:bg-cream-100 transition-colors group"
                >
                  <div className="p-4 bg-forest/10 rounded-xl mr-5 group-hover:bg-forest/20 transition-colors">
                    <Mail size={24} className="text-forest" />
                  </div>
                  <div>
                    <p className="text-xs text-forest/40 mb-1 uppercase tracking-wider">邮箱</p>
                    <p className="font-medium text-forest">{person.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${person.phone}`}
                  className="flex items-center p-5 bg-cream-50 rounded-xl hover:bg-cream-100 transition-colors group"
                >
                  <div className="p-4 bg-forest/10 rounded-xl mr-5 group-hover:bg-forest/20 transition-colors">
                    <Phone size={24} className="text-forest" />
                  </div>
                  <div>
                    <p className="text-xs text-forest/40 mb-1 uppercase tracking-wider">电话</p>
                    <p className="font-medium text-forest">{person.phone}</p>
                  </div>
                </a>

                <div className="flex items-center p-5 bg-cream-50 rounded-xl">
                  <div className="p-4 bg-forest/10 rounded-xl mr-5">
                    <MapPin size={24} className="text-forest" />
                  </div>
                  <div>
                    <p className="text-xs text-forest/40 mb-1 uppercase tracking-wider">地址</p>
                    <p className="font-medium text-forest">{person.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-10 pt-8 border-t border-cream-200">
                <p className="text-xs text-forest/40 uppercase tracking-wider mb-5">社交媒体</p>
                <div className="flex space-x-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-cream-50 rounded-xl text-forest hover:bg-forest hover:text-white transition-colors"
                  >
                    <Github size={24} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl p-10 border border-cream-200 shadow-soft h-full flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-forest to-accent rounded-2xl flex items-center justify-center mb-8 shadow-elegant">
                <Send size={40} className="text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-forest mb-4">期待与您联系</h3>
              <p className="text-forest/50 mb-10 max-w-md leading-relaxed">
                如果您对我的作品集或技术能力有任何问题，欢迎通过邮件或其他方式与我取得联系。我会尽快回复您。
              </p>
              <a
                href={`mailto:${person.email}`}
                className="px-10 py-4 bg-forest text-white font-medium rounded-full hover:bg-forest-light transition-all duration-300 shadow-elegant hover:shadow-lift"
              >
                发送邮件
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
