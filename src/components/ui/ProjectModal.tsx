import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { projects } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

export default function ProjectModal() {
  const { selectedProjectId, setSelectedProjectId } = usePortfolioStore();
  
  if (!selectedProjectId) return null;

  const project = projects.find((p) => p.id === selectedProjectId);
  if (!project) return null;

  const handleClose = () => setSelectedProjectId(null);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleClose}
    >
      <motion.div
        className="bg-dark-card rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto border border-dark-border"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-dark-card border-b border-dark-border p-6 flex justify-between items-start">
          <div>
            <span className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full mb-3 inline-block">
              {project.category === 'ai' ? 'AI' : 
               project.category === 'frontend' ? '前端' : 
               project.category === 'backend' ? '后端' : '桌面端'}
            </span>
            <h3 className="text-2xl font-bold">{project.title}</h3>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-dark-border rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
              项目简介
            </h4>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
              {project.details}
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              技术栈
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-dark-bg border border-dark-border rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div>
            <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              亮点
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="px-3 py-1.5 bg-accent/10 text-accent border border-accent/30 rounded-full text-sm"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
