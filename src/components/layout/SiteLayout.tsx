import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/** On every route change: jump to the #hash target if there is one, otherwise to the top. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait a frame so the new page has rendered its sections
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

/** A 2px blue line across the top that fills as the page is read. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-blue"
    />
  );
};

const SiteLayout = ({ children }: { children: ReactNode }) => {
  const reduce = useReducedMotion();
  return (
    <div className="grid-paper min-h-screen">
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      {/* Each page fades in as it mounts, so route changes cross-fade */}
      <motion.main
        id="main"
        tabIndex={-1}
        className="outline-none"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
};

export default SiteLayout;
