import { motion, useScroll } from "framer-motion";

export default function ReadingProgress() {

  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500"
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}