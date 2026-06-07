import { motion } from 'framer-motion';
import { Cpu, Globe, Server, Monitor } from 'lucide-react';
import { projects } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const categoryFilters = [
  { id: 'all', label: '全部', icon: null },
  { id: 'ai', label: 'AI', icon: Cpu },
  { id: 'frontend', label: '前端', icon: Globe },
  { id: 'backend', label: '后端', icon: Server },
  { id: 'desktop', label: '桌面端', icon: Monitor },
];

export default function Projects() {
  const { projectFilter, setProjectFilter, setSelectedProjectId } = usePortfolioStore();

  const filteredProjects = projectFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === projectFilter);

  return (
    <section id="projects" className="py-28 bg-cream-100">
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
            项目 <span className="text-accent">作品集</span>
          </h2>
          <p className="text-forest/50 max-w-2xl mx-auto text-lg">
            从前端界面到后端服务，从桌面应用到AI系统，展示完整的技术能力
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-forest via-accent to-gold mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {categoryFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setProjectFilter(filter.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center ${
                projectFilter === filter.id
                  ? 'bg-forest text-white shadow-elegant'
                  : 'bg-white text-forest/60 hover:text-forest hover:bg-cream-50 border border-cream-200'
              }`}
            >
              {filter.icon && <filter.icon size={16} className="mr-2" />}
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group bg-white rounded-2xl border border-cream-200 overflow-hidden hover:shadow-elegant transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedProjectId(project.id)}
            >
              {/* Project Header */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-5">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    project.category === 'ai' ? 'bg-purple-50 text-purple-600' :
                    project.category === 'frontend' ? 'bg-blue-50 text-blue-600' :
                    project.category === 'backend' ? 'bg-green-50 text-green-600' :
                    'bg-orange-50 text-orange-600'
                  }`}>
                    {project.category === 'ai' ? 'AI' : 
                     project.category === 'frontend' ? '前端' : 
                     project.category === 'backend' ? '后端' : '桌面端'}
                  </span>
                </div>
                <h3 className="text-lg font-serif font-semibold mb-3 text-forest group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-forest/50 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="px-8 pb-8">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-cream-100 rounded-md text-xs text-forest/50"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-3 py-1 bg-cream-100 rounded-md text-xs text-forest/30">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Hover Effect */}
              <div className="h-1 bg-gradient-to-r from-forest to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
