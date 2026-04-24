import { useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate, useSpring, useTransform } from 'framer-motion';
import { Send, Mail } from 'lucide-react';
import { FaLinkedin, FaGithub, FaHackerrank } from 'react-icons/fa';

function MagneticButton({ children, className, href, onClick }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  function handleMouseMove(e) {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.2);
    y.set(middleY * 0.2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      target={href && href !== '#' && !href.startsWith('tel:') ? "_blank" : undefined}
      rel={href && href !== '#' && !href.startsWith('tel:') ? "noopener noreferrer" : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseXSpring, y: mouseYSpring }}
      className={className}
    >
      {children}
    </Component>
  );
}

function SpotlightCard({ children, className }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden bg-[#05020a]/80 backdrop-blur-xl border border-white/10 ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 mix-blend-screen"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(138, 43, 226, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 border border-cosmic-accent/50 z-20"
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
      {children}
    </div>
  );
}

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;
    
    // Construct the mailto link with form data
    const mailtoLink = `mailto:kumardharun706@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0D%0A%0D%0AReply Email: ${encodeURIComponent(email)}`;
    
    // Trigger the email client
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-accent to-cosmic-primary">Connect</span></h2>
          <div className="w-24 h-1 bg-white/20 mx-auto rounded-full overflow-hidden mb-6">
            <motion.div
              className="h-full bg-cosmic-primary"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Want to Recruite me or know more ?? My inbox is always open. Feel free to contact me 👇.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <SpotlightCard className="p-8 md:p-12 rounded-[2rem]">
              <form className="flex flex-col gap-8 relative z-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group/input">
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white peer focus:outline-none focus:border-cosmic-accent focus:bg-white/10 transition-all duration-300"
                    />
                    <label htmlFor="name" className="absolute left-5 top-4 text-gray-500 font-mono text-sm pointer-events-none transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cosmic-accent peer-focus:bg-[#05020a] peer-focus:px-2 peer-valid:-top-3 peer-valid:text-xs peer-valid:bg-[#05020a] peer-valid:px-2">NAME</label>
                  </div>
                  <div className="relative group/input">
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white peer focus:outline-none focus:border-cosmic-accent focus:bg-white/10 transition-all duration-300"
                    />
                    <label htmlFor="email" className="absolute left-5 top-4 text-gray-500 font-mono text-sm pointer-events-none transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cosmic-accent peer-focus:bg-[#05020a] peer-focus:px-2 peer-valid:-top-3 peer-valid:text-xs peer-valid:bg-[#05020a] peer-valid:px-2">EMAIL</label>
                  </div>
                </div>
                <div className="relative group/input">
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white peer focus:outline-none focus:border-cosmic-accent focus:bg-white/10 transition-all duration-300 resize-none"
                  />
                  <label htmlFor="message" className="absolute left-5 top-4 text-gray-500 font-mono text-sm pointer-events-none transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cosmic-accent peer-focus:bg-[#05020a] peer-focus:px-2 peer-valid:-top-3 peer-valid:text-xs peer-valid:bg-[#05020a] peer-valid:px-2">MESSAGE</label>
                </div>
                <MagneticButton className="group relative flex justify-center items-center gap-3 w-full py-5 bg-gradient-to-r from-cosmic-primary to-cosmic-secondary text-white font-semibold tracking-wide rounded-xl overflow-hidden shadow-[0_0_20px_rgba(138,43,226,0.3)] hover:shadow-[0_0_30px_rgba(138,43,226,0.6)] transition-shadow">
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10">Send Transmission</span>
                  <Send size={18} className="relative z-10 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </MagneticButton>
              </form>
            </SpotlightCard>
          </motion.div>

          {/* Social Links & Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col justify-center h-full"
          >
            <SpotlightCard className="p-8 md:p-12 rounded-[2rem] h-full flex flex-col justify-center relative overflow-hidden">
              {/* Decorative background blur inside the card */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-cosmic-primary/20 rounded-full blur-[80px]" />

              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-8">Direct Communication</h3>

                <div className="flex items-center gap-6 text-gray-300 hover:text-white transition-colors cursor-pointer group mb-12">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-cosmic-accent group-hover:shadow-[0_0_20px_rgba(0,210,255,0.3)] transition-all">
                    <Mail size={24} className="group-hover:text-cosmic-accent transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-mono tracking-widest uppercase mb-1">Electronic Mail</div>
                    <div className="text-xl font-medium">kumardharun706@gmail.com</div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <h4 className="text-sm text-gray-500 font-mono tracking-widest uppercase mb-6">Network Nodes</h4>
                  <div className="flex gap-4">
                    {[
                      { icon: FaLinkedin, href: "https://www.linkedin.com/in/dharun-kumar-760291250" },
                      { icon: FaGithub, href: "https://github.com/DharunKumar706" },
                      { icon: FaHackerrank, href: "https://www.hackerrank.com/profile/kumardharun706" },
                    ].map((social, i) => (
                      <MagneticButton 
                        key={i} 
                        href={social.href}
                        className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:border-cosmic-primary hover:bg-cosmic-primary/20 hover:text-cosmic-accent transition-all duration-300 hover:shadow-[0_0_20px_rgba(138,43,226,0.3)] text-gray-300"
                      >
                        <social.icon size={22} />
                      </MagneticButton>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
