import React from "react";
import { motion } from "framer-motion";

export default function AnimatedPageWrapper({ children }) {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: 14,
        scale: 0.985,
        filter: "blur(3px)"
      }}
      animate={{ 
        opacity: 1, 
        y: 0,
        scale: 1,
        filter: "blur(0px)"
      }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1] // smooth "iOS-style" easing
      }}
      className="min-h-screen w-full"
    >
      {children}
    </motion.div>
  );
}
