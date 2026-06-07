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
    <section id="skills" className="py-28 bg-white">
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
            技术 <span className="text-accent">技能栈</span>
          </h2>
          <p className="text-forest/50 max-w-2xl mx-auto text-lg">
            掌握从前端到后端、从传统开发到AI应用的完整技术体系
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-forest via-accent to-gold mx-auto rounded-full mt-6" />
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
              className="bg-cream-50 rounded-2xl p-8 border border-cream-200"
            >
              <h3 className="text-lg font-serif font-semibold mb-8 flex items-center text-forest">
                <span className="w-10 h-10 bg-forest/10 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-accent font-bold">{categoryIndex + 1}</span>
                </span>
                {categoryLabels[category]}
              </h3>

              <div className="space-y-5">
                {groupedSkills[category].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-forest/70">{skill.name}</span>
                      <span className="text-sm text-accent font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-forest to-accent rounded-full"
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
