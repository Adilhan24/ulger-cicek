"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1900);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      document.body.style.overflow = "";
    }
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <svg width="64" height="64" viewBox="0 0 100 100" fill="none">
              <path
                className="line-draw"
                d="M50 20 C 60 30, 60 45, 50 55 C 40 45, 40 30, 50 20 Z M50 55 C 60 65, 60 78, 50 88 C 40 78, 40 65, 50 55 Z M50 20 C 35 25, 20 25, 15 35 C 25 40, 38 38, 50 20 Z M50 20 C 65 25, 80 25, 85 35 C 75 40, 62 38, 50 20 Z"
                stroke="#506D4E"
                strokeWidth="1.5"
              />
            </svg>
            <span className="font-display text-2xl tracking-[0.25em] text-ink">
              ÜLGER ÇİÇEK
            </span>
          </motion.div>
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "60%" }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="mt-6 h-[1.5px] max-w-[220px] bg-clay"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
