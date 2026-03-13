import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "motion/react";

export function Background() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  // Fluid spring configuration to simulate water sloshing
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 25,
    stiffness: 40,
    mass: 2.5
  });

  // Map scroll progress to movement (parallax + slosh)
  // If reduced motion is preferred, keep movement at 0
  const y1 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vh", "0vh"] : ["0vh", "40vh"]);
  const x1 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vw", "0vw"] : ["0vw", "15vw"]);

  const y2 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vh", "0vh"] : ["0vh", "-50vh"]);
  const x2 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vw", "0vw"] : ["0vw", "-20vw"]);

  const y3 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vh", "0vh"] : ["0vh", "-40vh"]);
  const x3 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vw", "0vw"] : ["0vw", "20vw"]);

  const y4 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vh", "0vh"] : ["0vh", "30vh"]);
  const x4 = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? ["0vw", "0vw"] : ["0vw", "-25vw"]);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0A] pointer-events-none transition-colors duration-500">
      {/* Soft Blue Orb */}
      <motion.div
        style={{ y: y1, x: x1 }}
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw]"
      >
        <motion.div
          className="w-full h-full rounded-full bg-[#00B5E2] opacity-[0.15] blur-[100px] md:blur-[140px]"
          animate={prefersReducedMotion ? { opacity: 0.15 } : {
            scale: [1, 1.1, 1],
            x: ["0%", "5%", "0%"],
            y: ["0%", "5%", "0%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      
      {/* Grey Orb */}
      <motion.div
        style={{ y: y2, x: x2 }}
        className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw]"
      >
        <motion.div
          className="w-full h-full rounded-full bg-[#94A3B8] dark:bg-[#334155] opacity-[0.25] blur-[100px] md:blur-[140px] transition-colors duration-500"
          animate={prefersReducedMotion ? { opacity: 0.15 } : {
            scale: [1, 1.2, 1],
            x: ["0%", "-5%", "0%"],
            y: ["0%", "10%", "0%"],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Sky Blue Orb */}
      <motion.div
        style={{ y: y3, x: x3 }}
        className="absolute bottom-[-20%] left-[10%] w-[60vw] h-[60vw]"
      >
        <motion.div
          className="w-full h-full rounded-full bg-[#38BDF8] dark:bg-[#0EA5E9] opacity-[0.12] blur-[120px] md:blur-[160px] transition-colors duration-500"
          animate={prefersReducedMotion ? { opacity: 0.12 } : {
            scale: [1, 1.15, 1],
            x: ["0%", "10%", "0%"],
            y: ["0%", "-5%", "0%"],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Light Grey Orb */}
      <motion.div
        style={{ y: y4, x: x4 }}
        className="absolute bottom-[10%] right-[10%] w-[45vw] h-[45vw]"
      >
        <motion.div
          className="w-full h-full rounded-full bg-[#CBD5E1] dark:bg-[#475569] opacity-[0.2] blur-[100px] md:blur-[140px] transition-colors duration-500"
          animate={prefersReducedMotion ? { opacity: 0.15 } : {
            scale: [1, 1.1, 1],
            x: ["0%", "-10%", "0%"],
            y: ["0%", "-10%", "0%"],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
