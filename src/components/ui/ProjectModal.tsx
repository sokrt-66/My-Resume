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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest/30 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleClose}
    >
      <motion.div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-lift"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-cream-200 p-8 flex justify-between items-start z-10">
          <div>
            <span className={`px-4 py-1.5 text-sm font-medium rounded-full mb-3 inline-block ${
              project.category === 'ai' ? 'bg-purple-100 text-purple-700' :
              project.category === 'frontend' ? 'bg-blue-100 text-blue-700' :
              project.category === 'backend' ? 'bg-green-100 text-green-700' :
              'bg-orange-100 text-orange-700'
            }`}>
              {project.category === 'ai' ? 'AI' : 
               project.category === 'frontend' ? '前端' : 
               project.category === 'backend' ? '后端' : '桌面端'}
            </span>
            <h3 className="text-2xl font-serif font-bold text-forest">{project.title}</h3>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-cream-100 rounded-lg transition-colors text-forest/60 hover:text-forest"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold text-forest/40 uppercase tracking-widest mb-3">
              项目简介
            </h4>
            <p className="text-forest/70 leading-relaxed whitespace-pre-line">
              {project.details}
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-semibold text-forest/40 uppercase tracking-widest mb-4">
              技术栈
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-cream-100 border border-cream-200 rounded-full text-sm text-forest/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div>
            <h4 className="text-xs font-semibold text-forest/40 uppercase tracking-widest mb-4">
              亮点
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="px-4 py-2 bg-forest/10 text-forest border border-forest/20 rounded-full text-sm"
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
