import { motion } from 'framer-motion';
import { skills } from '../../data/portfolio';

const categoryLabels: Record<string, string> = {
  language: '编程语言',
  frontend: '前端开发',
  backend: '后端开发',
  ai: 'AI/机器学习',
  database: '数据库',
  devops: '运维/其他'
};

const categoryOrder = ['language', 'frontend', 'backend', 'ai', 'database', 'devops'];

export default function Skills() {
  const groupedSkills = categoryOrder.reduce((acc, category) => {
    acc[category] = skills.filter((s) => s.category === category);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <section id="skills" className="py-24 bg-dark-card">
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
            技术 <span className="text-gradient">技能栈</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            掌握从前端到后端、从传统开发到AI应用的完整技术体系
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryOrder.map((category, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="bg-dark-bg rounded-2xl p-6 border border-dark-border"
            >
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <span className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-primary text-sm font-bold">
                    {categoryIndex + 1}
                  </span>
                </span>
                {categoryLabels[category]}
              </h3>

              <div className="space-y-4">
                {groupedSkills[category].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-300">{skill.name}</span>
                      <span className="text-sm text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
