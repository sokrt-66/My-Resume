import { motion } from 'framer-motion';
import { GraduationCap, Award, Users, Lightbulb } from 'lucide-react';
import { person, awards } from '../../data/portfolio';

const advantages = [
  {
    icon: Lightbulb,
    title: '技术整合能力强',
    description: '具备从前端到后端、从传统开发到AI应用的全链路技术栈'
  },
  {
    icon: Users,
    title: '团队协作与教学',
    description: '协会内部培训和面向全校学生的实践指导经验'
  },
  {
    icon: Award,
    title: '竞赛获奖丰富',
    description: 'ICPC铜奖、蓝桥杯省一、金盾信安杯二等奖等'
  }
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-cream-100">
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
            关于 <span className="text-accent">我</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-forest via-accent to-gold mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl p-10 border border-cream-200 shadow-soft">
              <div className="flex items-center mb-8">
                <div className="p-4 bg-cream-100 rounded-xl mr-5">
                  <GraduationCap size={28} className="text-forest" />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-forest">教育背景</h3>
              </div>

              <div className="space-y-6">
                {person.education.map((edu, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-cream-300">
                    <div className="absolute -left-2.5 top-0 w-5 h-5 bg-accent rounded-full border-4 border-white" />
                    <p className="text-sm text-accent font-medium mb-1">{edu.period}</p>
                    <h4 className="text-xl font-serif font-semibold text-forest mb-1">{edu.school}</h4>
                    <p className="text-forest/60">{edu.major}</p>
                  </div>
                ))}
              </div>

              {/* Coursework */}
              <div className="mt-10 pt-8 border-t border-cream-200">
                <h4 className="text-xs font-semibold text-forest/40 uppercase tracking-widest mb-4">
                  主修课程
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    '数据结构', '计算机网络', '操作系统', '计算机组成原理',
                    '网络安全技术', 'C语言程序设计', 'Java程序设计',
                    'Python程序设计', '数据库原理', '软件工程'
                  ].map((course) => (
                    <span
                      key={course}
                      className="px-4 py-1.5 bg-cream-100 rounded-full text-sm text-forest/60"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Advantages */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {advantages.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-cream-200 shadow-soft hover:shadow-elegant transition-all duration-500"
              >
                <div className="flex items-start">
                  <div className="p-4 bg-cream-100 rounded-xl mr-5 flex-shrink-0">
                    <item.icon size={28} className="text-forest" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif font-semibold text-forest mb-2">{item.title}</h4>
                    <p className="text-forest/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Awards Preview */}
            <div className="bg-white rounded-2xl p-8 border border-cream-200 shadow-soft">
              <h4 className="text-lg font-serif font-semibold text-forest mb-5">近期获奖</h4>
              <div className="space-y-4">
                {awards.slice(0, 3).map((award, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <span className="text-forest/70">{award.title}</span>
                    <span className="text-accent font-semibold">{award.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
