'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.css';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide shortly after the page becomes interactive. Waiting for the window
    // `load` event (every image and video) kept the page covered for seconds,
    // which hurt real-user speed metrics (LCP) and bounce rate.
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className={styles.preloaderContainer}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className={styles.logoWrapper}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <img
                src="/logo.svg"
                alt="ZAVIROQ"
                className={styles.darkLogo}
                style={{ width: '200px', height: 'auto', objectFit: 'contain' }}
              />
              <img
                src="/zaviroq-logo-white.png"
                alt="ZAVIROQ"
                className={styles.lightLogo}
                style={{ width: '200px', height: 'auto', objectFit: 'contain' }}
              />
            </motion.div>
            <motion.div
              className={styles.loadingBarContainer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className={styles.loadingBar}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
