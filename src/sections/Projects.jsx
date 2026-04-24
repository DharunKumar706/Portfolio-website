import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ExternalLink, Code, X } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Marine Pollution Detection',
    category: 'AI and Geolocation System',
    image: 'https://i.pinimg.com/736x/2b/6d/2b/2b6d2baf3b25f584152f0122186972e6.jpg',
    description: 'Built a real-time marine debris detection system using YOLOv11 for real-time object detection, leveraging CNN-based feature extraction with multi-scale learning using FPN and spatial feature fusion. It uses CIoU loss for localization, BCE for classification, and Dice loss for segmentation, optimized via AdamW and cyclic learning rates. The pipeline includes CLAHE-based image enhancement, temporal fusion, and data augmentation, followed by NMS-based post-processing. Detected objects are geotagged and analyzed using geospatial mapping and spatial density techniques for pollution hotspot detection.',
    tech: ['YOLOv11', 'NMS', 'CNN', 'DBSCAN', 'Geospatial Mapping', 'AdamW', 'Cyclic LR', 'CLAHE', 'CIoU Loss', 'BCE Loss', 'Dice Loss'],
    github: '#',
    live: '#',
  },
  {
    id: 2,
    title: 'Credit Loan Risk Analyzer',
    category: 'Rule-Based Engine',
    image: 'https://i.pinimg.com/1200x/2f/f5/8e/2ff58eb491c66204b914a4d68ce8f967.jpg',
    description: 'Implemented a hybrid credit risk system combining weighted scoring and rule-based decisioning with LLM-driven contextual analysis for multi-factor loan risk classification(High/Medium/Low).',
    tech: ['Gemini LLM', 'RAG', 'FASTAPI', 'SQLite'],
    github: '#',
    live: '#',
  },
  {
    id: 3,
    title: 'AML Detection',
    category: 'XGBoost-based classifier',
    image: 'https://i.pinimg.com/736x/ab/35/14/ab3514d144c4e55c2dde35c0abe1e858.jpg',
    description: 'Built an Anti Money Laundering detection system using XGBoost with behavioral feature engineering and explainable AI (SHAP) for high-accuracy fraud classification and transaction-level interpretability.',
    tech: ['XGBoost', 'Isolation Forest', 'SHAP', 'FastAPI'],
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Smart Resume Analyzer',
    category: 'Semantic-Similarity System',
    image: 'https://i.pinimg.com/736x/f5/33/94/f5339444f7c36b6a0eba1b7e669d2d54.jpg',
    description: 'Built a resume–job matching system using Sentence Transformers for semantic embedding and cosine similarity for relevance scoring, combined with keyword-based skill extraction and set-difference analysis for skill gap detection, deployed via Streamlit and FastAPI with automated PDF reporting.',
    tech: ['PyMuPDF', 'Set Difference', 'Cosine Similarity', 'Sentence Transformers', 'RAG', 'FAISS', 'Streamlit', 'FastAPI'],
    github: '#',
    live: '#',
  }
];

// Spotlight Card Component
function ProjectCard({ project, onClick }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      layoutId={`project-container-${project.id}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.320, 1] }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col cursor-pointer rounded-2xl bg-[#110c1c] border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10"
      style={{
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(138, 43, 226, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100 border border-cosmic-accent/30 z-20 mix-blend-overlay"
        style={{
          maskImage: useMotionTemplate`
            radial-gradient(
              250px circle at ${mouseX}px ${mouseY}px,
              black,
              transparent
            )
          `,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              250px circle at ${mouseX}px ${mouseY}px,
              black,
              transparent
            )
          `,
        }}
      />

      <div className="h-64 overflow-hidden relative z-10">
        <motion.img
          layoutId={`project-image-${project.id}`}
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <motion.div
          initial={{ opacity: 0.9 }}
          whileHover={{ opacity: 0.6 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-[#110c1c] via-[#110c1c]/50 to-transparent"
        />
      </div>

      <div className="p-6 relative z-10 flex-grow flex flex-col bg-[#110c1c]">
        <motion.div
          layoutId={`project-category-${project.id}`}
          initial={{ opacity: 0.8 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="text-cosmic-accent text-xs font-mono mb-3 tracking-widest uppercase"
        >
          {project.category}
        </motion.div>
        <motion.h3
          layoutId={`project-title-${project.id}`}
          className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all duration-300"
        >
          {project.title}
        </motion.h3>
        <div className="flex gap-2 flex-wrap mt-auto pt-4">
          {project.tech.slice(0, 3).map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className="text-[10px] uppercase font-mono tracking-wider bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-gray-400 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300"
            >
              {tech}
            </motion.span>
          ))}
          {project.tech.length > 3 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.3 }}
              className="text-[10px] uppercase font-mono tracking-wider bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-gray-400 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300"
            >
              +{project.tech.length - 3}
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedId]);

  return (
    <section id="projects" className={`py-24 relative ${selectedId ? 'z-[100]' : 'z-10'} bg-[#030014]/50`}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:flex md:items-end md:justify-between"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 font-sans tracking-tight">Featured Work</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cosmic-primary to-cosmic-accent rounded-full neon-box" />
          </div>
          <p className="hidden md:block text-gray-400 font-mono text-sm uppercase tracking-widest max-w-xs text-right">
            Explore the intersection of ideas and core flexibility.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto" style={{ perspective: 1000 }}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedId(project.id)}
            />
          ))}
        </div>

        {/* Cinematic Modal */}
        <AnimatePresence>
          {selectedId && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center px-4 md:px-0 py-8 md:py-0">
              <motion.div
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
                exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute inset-0 bg-[#030014]/80"
                onClick={() => setSelectedId(null)}
              />

              {projects.filter(p => p.id === selectedId).map(project => (
                <motion.div
                  key={project.id}
                  layoutId={`project-container-${project.id}`}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.23, 1, 0.320, 1]
                  }}
                  className="bg-gradient-to-b from-[#0a0514] to-[#140820] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl relative z-10 border border-white/10 shadow-[0_0_60px_rgba(138,43,226,0.4)] custom-scrollbar"
                >
                  <button
                    onClick={() => setSelectedId(null)}
                    className="absolute top-6 right-6 z-50 flex items-center justify-center w-10 h-10 bg-black/50 backdrop-blur-md hover:bg-cosmic-primary/80 rounded-full text-white transition-all duration-300 border border-white/10 group hover:shadow-[0_0_20px_rgba(138,43,226,0.6)]"
                  >
                    <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                  </button>

                  <div className="h-48 md:h-64 relative overflow-hidden rounded-t-3xl">
                    <motion.img
                      layoutId={`project-image-${project.id}`}
                      src={project.image}
                      alt={project.title}
                      initial={{ scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-full h-full object-cover opacity-60"
                    />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-[#0a0514]/60 to-transparent"
                    />
                  </div>

                  <div className="p-8 md:p-12 relative -mt-20 z-20">
                    <motion.div
                      layoutId={`project-category-${project.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      className="inline-block px-4 py-1.5 rounded-full bg-cosmic-accent/10 border border-cosmic-accent/30 text-cosmic-accent text-xs font-mono mb-6 tracking-widest uppercase backdrop-blur-md"
                    >
                      {project.category}
                    </motion.div>

                    <motion.h3
                      layoutId={`project-title-${project.id}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400"
                    >
                      {project.title}
                    </motion.h3>

                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                    >
                      <h4 className="text-white text-lg font-semibold mb-3">Overview</h4>
                      <p className="text-gray-300 text-base md:text-lg mb-10 leading-relaxed font-light">
                        {project.description}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.35 }}
                      className="flex flex-wrap gap-4 items-center justify-start border-t border-white/10 pt-8"
                    >
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-gray-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
