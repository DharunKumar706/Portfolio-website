import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { ExternalLink, Download } from 'lucide-react';

function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2500, bounce: 0 });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest) + "+";
      }
    });
  }, [springValue]);

  return <span ref={ref}>0+</span>;
}

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative floating orb */}
      <motion.div
        className="absolute top-1/4 left-0 w-64 h-64 bg-cosmic-accent/10 rounded-full blur-[100px] pointer-events-none"
        animate={{ y: [-50, 50, -50], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16 relative">
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500 inline-block">
              Beyond the Code
            </h2>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-cosmic-accent to-transparent" />
          </div>

          <div className="relative group">
            {/* Glowing border effect on hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cosmic-primary to-cosmic-accent rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />

            <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden bg-[#0a0514]/80 backdrop-blur-xl border border-white/5">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cosmic-primary/10 via-transparent to-transparent opacity-50" />

              <div className="relative z-10 space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  I am a Full Stack Developer and AI Enthusiast with a passion for building seamless, intuitive, and futuristic web experiences. My journey in tech is driven by curiosity and a constant desire to push the boundaries of what's possible on the web.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  I am currently pursuing my B.Tech Degree in Computer Science and Engineering at SRMIST Trichy, maintaining a strong academic record with a <b><b>CGPA of 9.12/10</b></b>. My formal education continuously reinforces my solid foundation in software development and intelligent systems.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  When I'm not coding, you'll find me exploring the latest in machine learning, designing sleek user interfaces, or contributing to open-source projects. I believe in writing clean, maintainable code that not only solves problems but also provides an exceptional user experience.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="mt-10 flex flex-wrap gap-4 relative z-10"
              >
                <a 
                  href="https://drive.google.com/file/d/1yvT05EUUfHm4F43BmnBNFtNcpwednB4w/view?usp=sharing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-cosmic-primary text-white rounded-xl font-medium hover:bg-cosmic-accent transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 group shadow-[0_0_20px_rgba(138,43,226,0.3)] hover:shadow-[0_0_30px_rgba(138,43,226,0.5)]"
                >
                  View Resume
                  <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                
                <a 
                  href="https://drive.google.com/uc?export=download&id=1yvT05EUUfHm4F43BmnBNFtNcpwednB4w" 
                  className="group relative inline-flex items-center gap-2 px-8 py-3 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,210,255,0.4)] hover:-translate-y-1"
                >
                  {/* Premium Gradient Border */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary via-cosmic-accent to-cosmic-primary opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Dark Inner Background */}
                  <div className="absolute inset-[1.5px] bg-[#0a0514] rounded-[10.5px] group-hover:bg-[#0a0514]/80 transition-colors duration-300" />
                  
                  {/* Dynamic Shine Sweep Effect */}
                  <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[25deg] group-hover:left-[200%] transition-all duration-700 ease-in-out z-10" />

                  <span className="relative z-20 font-medium tracking-wide text-gray-200 group-hover:text-white transition-colors duration-300">Download Resume</span>
                  <Download size={18} className="relative z-20 text-cosmic-accent group-hover:translate-y-1 transition-transform duration-300" />
                </a>
              </motion.div>

              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative z-10">
                {[
                  { label: 'Years Experience', value: 3 },
                  { label: 'Projects Completed', value: 10 },
                  { label: 'Lines of Code', value: 9999 },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, delay: i * 0.15 + 0.5 }}
                    className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cosmic-accent/30 transition-colors"
                  >
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-cosmic-accent to-cosmic-primary mb-2 drop-shadow-[0_0_15px_rgba(0,210,255,0.5)]">
                      {stat.label === 'Lines of Code' ? (
                        <span><AnimatedCounter value={stat.value} /></span>
                      ) : (
                        <AnimatedCounter value={stat.value} />
                      )}
                    </div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest font-mono mt-3">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
