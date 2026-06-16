'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MaterialIcon from './MaterialIcon';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 md:bottom-8 right-6 z-50 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-surface-container-high shadow-lg flex items-center justify-center text-primary hover:bg-white hover:shadow-xl transition-all active:scale-90"
        >
          <MaterialIcon name="keyboard_arrow_up" size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
