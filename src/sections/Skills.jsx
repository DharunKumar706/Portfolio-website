import { motion } from 'framer-motion';

const skills = [
  { name: 'Python', level: 90, color: 'from-[#3776AB] to-[#FFD43B]' },
  { name: 'Java', level: 85, color: 'from-[#ED8B00] to-[#f89820]' },
  { name: 'YOLO', level: 95, color: 'from-[#FF6F00] to-[#FFA000]' },
  { name: 'RAG', level: 85, color: 'from-cosmic-primary to-cosmic-accent' },
  { name: 'XGBoost', level: 75, color: 'from-[#128a3b] to-[#20c95d]' },
  { name: 'Langchain', level: 80, color: 'from-[#3776AB] to-[#FFD43B]' },
  { name: 'FastAPI', level: 80, color: 'from-[#009688] to-[#FF9800]' },
  { name: 'SQL', level: 70, color: 'from-[#42A5F5] to-[#FFFFFF]' }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10 overflow-hidden">
      {/* Background Floating Nodes */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-cosmic-accent rounded-full blur-[2px]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * 100 - 50],
            x: [0, Math.random() * 100 - 50],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-accent to-white">Algorithms</span></h2>
          <div className="w-24 h-1 bg-white/20 mx-auto rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-cosmic-accent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto glass p-8 md:p-14 rounded-[2.5rem] relative overflow-hidden bg-[#05020a]/60 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {/* Decorative plasma background element */}
          <motion.div
            className="absolute -top-32 -right-32 w-96 h-96 bg-cosmic-primary/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-32 -left-32 w-96 h-96 bg-cosmic-accent/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen"
            animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 relative z-10">
            {skills.map((skill, i) => (
              <div key={skill.name} className="group">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-sans text-lg font-medium tracking-wide text-gray-200 group-hover:text-white transition-colors">{skill.name}</span>
                  <span className="text-gray-400 font-mono text-sm group-hover:text-cosmic-accent transition-colors">{skill.level}%</span>
                </div>
                <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1.5, delay: i * 0.1, ease: [0.17, 0.67, 0.83, 0.67] }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative shadow-[0_0_15px_rgba(255,255,255,0.3)]`}
                  >
                    {/* Plasma core effect */}
                    <motion.div
                      className="absolute inset-0 bg-white/30 mix-blend-overlay blur-[1px]"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
