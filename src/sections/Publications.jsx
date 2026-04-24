import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ExternalLink, BookOpen, X } from 'lucide-react';

const publications = [
  {
    id: 1,
    title: 'Advanced Potato Leaf Disease Classification Using YOLOv9',
    venue: 'Published as Journal in IGI Global Publishing Industry',
    date: '2025',
    image: 'https://i.pinimg.com/1200x/50/e0/30/50e0303cd4588e8490894ba362d53c95.jpg',
    abstract: "This paper outlines a fresh approach for real - time potato disease classification using the YOLOv9 deep learning model. The dataset used to train the model contained both healthy and diseased potato plants, enabling it to identify the main diseases found in potato plants: Late Blight, Early Blight, and Black Leg. The process involved data preprocessing, model training, and evaluation to enhance the performance. The findings demonstrate that the YOLOv9 model attains high accuracy and quick inference time, making it suitable for agricultural applications.",
    link: 'https://www.igi-global.com/affiliate/s-dharunkumar/511746',
  },
  {
    id: 2,
    title: 'AI-Powered Marine Waste Detection with YOLOv11 and Geospatial Mapping',
    venue: 'IEEE International Conference on ACCAI',
    date: '2025',
    image: 'https://i.pinimg.com/736x/ed/64/14/ed641487fed039fae0c8fcffd21c6b39.jpg',
    abstract: 'Marine plastic pollution poses a growing threat to ocean ecosystems, demanding efficient, scalable, and real-time detection solutions. This paper presents an AI-powered marine debris detection system utilizing the YOLOv11 object detection algorithm, implemented with ship-mounted cameras for wide-area ocean surveillance. The system achieved an accuracy of 91.2%, a precision of 89.5%, and a recall of 90.3%, outperforming previous YOLO versions in both speed and reliability. Furthermore, adaptive image enhancement techniques such as CLAHE and temporal information fusion were explored to improve detection under poor lighting and occlusion scenarios. Outputs are geotagged and visualized on a live map interface accessible to NGOs for initiating cleanup operations.',
    link: 'https://drive.google.com/file/d/1pffPY_W5wc7OKSRldQ1smwrKEy7RlvNv/view?usp=sharing',
    actionText: 'See Certificate',
  }
];

function PublicationCard({ pub, onClick }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      layoutId={`pub-container-${pub.id}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.320, 1] }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col md:flex-row cursor-pointer rounded-2xl bg-[#110c1c] border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10 w-full mb-6"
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

      {/* Image Section */}
      <div className="md:w-1/3 h-48 md:h-auto overflow-hidden relative z-10 hidden md:block">
        <motion.img
          layoutId={`pub-image-${pub.id}`}
          src={pub.image}
          alt={pub.title}
          className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#110c1c]/50 to-[#110c1c]" />
      </div>

      {/* Content Section */}
      <div className="p-6 md:p-8 md:w-2/3 relative z-10 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-3">
          <BookOpen className="text-cosmic-accent" size={18} />
          <motion.span
            layoutId={`pub-venue-${pub.id}`}
            className="text-cosmic-accent text-xs font-mono tracking-widest uppercase"
          >
            {pub.venue} • {pub.date}
          </motion.span>
        </div>

        <motion.h3
          layoutId={`pub-title-${pub.id}`}
          className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all duration-300 line-clamp-2"
        >
          {pub.title}
        </motion.h3>



      </div>
    </motion.div>
  );
}

export default function Publications() {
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
    <section id="publications" className={`py-24 relative ${selectedId ? 'z-[100]' : 'z-10'} bg-transparent`}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:flex md:items-end md:justify-between"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 font-sans tracking-tight">Publications</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cosmic-primary to-cosmic-accent rounded-full neon-box" />
          </div>
          <p className="hidden md:block text-gray-400 font-mono text-sm uppercase tracking-widest max-w-xs text-right">
            Research contributions and academic papers.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto flex flex-col">
          {publications.map((pub) => (
            <PublicationCard
              key={pub.id}
              pub={pub}
              onClick={() => setSelectedId(pub.id)}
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

              {publications.filter(p => p.id === selectedId).map(pub => (
                <motion.div
                  key={pub.id}
                  layoutId={`pub-container-${pub.id}`}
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
                      layoutId={`pub-image-${pub.id}`}
                      src={pub.image}
                      alt={pub.title}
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
                      layoutId={`pub-venue-${pub.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      className="inline-block px-4 py-1.5 rounded-full bg-cosmic-accent/10 border border-cosmic-accent/30 text-cosmic-accent text-xs font-mono mb-6 tracking-widest uppercase backdrop-blur-md"
                    >
                      {pub.venue} • {pub.date}
                    </motion.div>

                    <motion.h3
                      layoutId={`pub-title-${pub.id}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400"
                    >
                      {pub.title}
                    </motion.h3>

                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                    >
                      <h4 className="text-white text-lg font-semibold mb-3">Abstract</h4>
                      <p className="text-gray-300 text-base md:text-lg mb-10 leading-relaxed font-light">
                        {pub.abstract}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.35 }}
                      className="flex flex-wrap gap-4 items-center justify-end border-t border-white/10 pt-8"
                    >
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-cosmic-primary text-white rounded-xl font-medium hover:bg-cosmic-accent transition-colors duration-300 group"
                      >
                        {pub.actionText || 'Read Paper'}
                        <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                      </a>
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
