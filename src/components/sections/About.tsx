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
    <section id="about" className="py-24 bg-dark-bg">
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
            关于 <span className="text-gradient">我</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-dark-card rounded-2xl p-8 border border-dark-border">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-primary/20 rounded-xl mr-4">
                  <GraduationCap size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold">教育背景</h3>
              </div>

              <div className="space-y-4">
                {person.education.map((edu, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-primary/30">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full" />
                    <p className="text-sm text-primary mb-1">{edu.period}</p>
                    <h4 className="text-lg font-medium mb-1">{edu.school}</h4>
                    <p className="text-gray-400">{edu.major}</p>
                  </div>
                ))}
              </div>

              {/* Coursework */}
              <div className="mt-8">
                <h4 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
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
                      className="px-3 py-1 bg-dark-bg rounded-full text-sm text-gray-400"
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
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {advantages.map((item, index) => (
              <div
                key={index}
                className="bg-dark-card rounded-2xl p-6 border border-dark-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start">
                  <div className="p-3 bg-primary/20 rounded-xl mr-4 flex-shrink-0">
                    <item.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Awards Preview */}
            <div className="bg-dark-card rounded-2xl p-6 border border-dark-border">
              <h4 className="text-lg font-medium mb-4">近期获奖</h4>
              <div className="space-y-3">
                {awards.slice(0, 3).map((award, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-300">{award.title}</span>
                    <span className="text-primary font-medium">{award.year}</span>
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
