import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Publications', href: '#publications' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
  { name: 'Resume', href: 'https://drive.google.com/file/d/1yvT05EUUfHm4F43BmnBNFtNcpwednB4w/view?usp=sharing' },
];

function MagneticLink({ children, href, onClick }) {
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
    x.set(middleX * 0.3);
    y.set(middleY * 0.3);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseXSpring, y: mouseYSpring }}
      className="relative px-4 py-2 text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-widest font-medium group"
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-x-4 -bottom-1 h-px bg-gradient-to-r from-transparent via-cosmic-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Create a dynamic background opacity based on scroll
  const backgroundOpacity = useTransform(scrollY, [0, 100], [0, 0.8]);
  const borderColor = useTransform(scrollY, [0, 100], ["rgba(255,255,255,0)", "rgba(255,255,255,0.1)"]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 w-full z-50 transition-all duration-300"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div 
        className="absolute inset-0 backdrop-blur-md"
        style={{ backgroundColor: `rgba(3, 0, 20, ${backgroundOpacity.get()})`, borderBottom: `1px solid ${borderColor.get()}` }}
      />
      
      <div className={`container mx-auto px-6 md:px-12 flex justify-between items-center relative z-10 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
        <a href="#home" className="text-2xl font-bold tracking-tighter flex items-center gap-2 group">
          <Sparkles className="text-cosmic-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -ml-6" size={20} />
          <span className="text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cosmic-accent transition-all duration-300">DK</span>
          <span className="text-cosmic-accent group-hover:animate-pulse">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-2">
          {navItems.map((item) => (
            <MagneticLink key={item.name} href={item.href}>
              {item.name}
            </MagneticLink>
          ))}
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-white focus:outline-none p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#030014]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden relative z-0"
          >
            <div className="flex flex-col items-center py-8 gap-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-white hover:text-cosmic-accent transition-all text-xl tracking-widest font-medium relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-cosmic-accent group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
