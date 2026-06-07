import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Send } from 'lucide-react';
import { person } from '../../data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-dark-bg">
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
            联系 <span className="text-gradient">我</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            对我的作品感兴趣？期待与您取得联系
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-dark-card rounded-2xl p-8 border border-dark-border h-full">
              <h3 className="text-2xl font-bold mb-8">联系方式</h3>

              <div className="space-y-6">
                <a
                  href={`mailto:${person.email}`}
                  className="flex items-center p-4 bg-dark-bg rounded-xl hover:bg-primary/10 transition-colors group"
                >
                  <div className="p-3 bg-primary/20 rounded-xl mr-4 group-hover:bg-primary/30 transition-colors">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">邮箱</p>
                    <p className="font-medium">{person.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${person.phone}`}
                  className="flex items-center p-4 bg-dark-bg rounded-xl hover:bg-primary/10 transition-colors group"
                >
                  <div className="p-3 bg-primary/20 rounded-xl mr-4 group-hover:bg-primary/30 transition-colors">
                    <Phone size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">电话</p>
                    <p className="font-medium">{person.phone}</p>
                  </div>
                </a>

                <div className="flex items-center p-4 bg-dark-bg rounded-xl">
                  <div className="p-3 bg-primary/20 rounded-xl mr-4">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">地址</p>
                    <p className="font-medium">{person.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-dark-border">
                <p className="text-sm text-gray-400 mb-4">社交媒体</p>
                <div className="flex space-x-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-dark-bg rounded-xl hover:bg-primary/20 transition-colors"
                  >
                    <Github size={24} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form / CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-dark-card rounded-2xl p-8 border border-dark-border h-full flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6">
                <Send size={40} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">期待与您联系</h3>
              <p className="text-gray-400 mb-8 max-w-md">
                如果您对我的作品集或技术能力有任何问题，欢迎通过邮件或其他方式与我取得联系。我会尽快回复您。
              </p>
              <a
                href={`mailto:${person.email}`}
                className="px-8 py-4 bg-gradient-to-r from-primary to-purple-600 text-white font-medium rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:-translate-y-0.5"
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
