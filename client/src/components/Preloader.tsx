import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let completeTimer: ReturnType<typeof setTimeout> | undefined;
    // 1.2s bar fill + 0.20s hold at 100% = 1.40s before fade-out
    const timer = setTimeout(() => {
      setIsVisible(false);
      completeTimer = setTimeout(() => onCompleteRef.current(), 350);
    }, 1400);
    return () => {
      clearTimeout(timer);
      if (completeTimer) clearTimeout(completeTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#0A0F1E',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            pointerEvents: 'none'
          }}
        >
          {/* Animated MSK monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              fontSize: '4rem',
              fontWeight: 'bold',
              color: '#00D4FF',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.2em'
            }}
          >
            MSK
          </motion.div>

          {/* Loading bar */}
          <motion.div
            style={{
              marginTop: '2rem',
              width: '200px',
              height: '2px',
              backgroundColor: '#1E3A5F',
              borderRadius: '999px',
              overflow: 'hidden'
            }}
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              style={{
                height: '100%',
                backgroundColor: '#00D4FF',
                borderRadius: '999px',
                boxShadow: '0 0 10px #00D4FF'
              }}
            />
          </motion.div>

          {/* Subtle tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            style={{
              marginTop: '1rem',
              color: '#8892A4',
              fontSize: '0.85rem',
              fontFamily: 'JetBrains Mono, monospace',
              letterSpacing: '0.1em'
            }}
          >
            Initializing portfolio...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
