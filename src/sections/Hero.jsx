import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 12, stiffness: 200 },
  },
};

export default function Hero() {
  const titleText = "Welcome to my Portfolio";
  const nameText = "Dharun Kumar";

  return (
    <section id="home" className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 text-center z-10 relative">

        {/* Floating magical element behind text */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cosmic-primary/20 rounded-full blur-[100px] pointer-events-none"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <motion.div
            className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-cosmic-accent/30 bg-cosmic-accent/10 backdrop-blur-md"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <Sparkles size={16} className="text-cosmic-accent" />
            <span className="text-cosmic-accent font-mono text-xs tracking-widest uppercase">
              {titleText}
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 flex flex-wrap justify-center overflow-hidden py-2">
            <span className="mr-4">Hi, I'm</span>
            <motion.span
              variants={sentence}
              initial="hidden"
              animate="visible"
              className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-primary via-[#d8b4fe] to-cosmic-accent neon-text flex"
            >
              {nameText.split('').map((char, index) => (
                <motion.span key={char + "-" + index} variants={letter}>
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-xl md:text-3xl text-gray-400 font-light max-w-2xl mx-auto mb-10"
          >
            Web/App Developer <span className="text-cosmic-accent">×</span> AI & ML Enthusiast
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="flex gap-6 justify-center"
          >
            <a href="#projects" className="group relative inline-flex items-center gap-2 px-8 py-4 bg-cosmic-primary text-white rounded-full overflow-hidden neon-box transition-all hover:scale-105 shadow-[0_0_20px_rgba(138,43,226,0.4)]">
              <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary to-cosmic-accent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative font-medium tracking-wide">Explore Work</span>
              <ArrowRight size={18} className="relative group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest text-gray-500 font-mono">Scroll</span>
        <div className="w-[2px] h-16 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-cosmic-accent rounded-full"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
