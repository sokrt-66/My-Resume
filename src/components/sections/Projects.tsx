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
    <section id="projects" className="py-24 bg-dark-bg">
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
            项目 <span className="text-gradient">作品集</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            从前端界面到后端服务，从桌面应用到AI系统，展示完整的技术能力
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {categoryFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setProjectFilter(filter.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center ${
                projectFilter === filter.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-dark-card text-gray-400 hover:text-white hover:bg-dark-border'
              }`}
            >
              {filter.icon && <filter.icon size={16} className="mr-2" />}
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group bg-dark-card rounded-2xl border border-dark-border overflow-hidden hover:border-primary/50 transition-all duration-300 cursor-pointer card-glow"
              onClick={() => setSelectedProjectId(project.id)}
            >
              {/* Project Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    project.category === 'ai' ? 'bg-purple-500/20 text-purple-400' :
                    project.category === 'frontend' ? 'bg-blue-500/20 text-blue-400' :
                    project.category === 'backend' ? 'bg-green-500/20 text-green-400' :
                    'bg-orange-500/20 text-orange-400'
                  }`}>
                    {project.category === 'ai' ? 'AI' : 
                     project.category === 'frontend' ? '前端' : 
                     project.category === 'backend' ? '后端' : '桌面端'}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="px-6 pb-6">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-dark-bg rounded-md text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2.5 py-1 bg-dark-bg rounded-md text-xs text-gray-500">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
