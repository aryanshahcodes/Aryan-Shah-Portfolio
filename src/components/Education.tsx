import { motion } from "motion/react";
import { resumeData } from "../data";

export function Education() {
  return (
    <section className="py-16">
      <h3 className="text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-10 text-center transition-colors duration-500">Education</h3>
      <div className="grid md:grid-cols-2 gap-8">
        {resumeData.education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, y: -4 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            className="relative group rounded-[2rem] p-[1.5px] shadow-[0_4px_24px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_40px_rgba(0,181,226,0.12)] dark:hover:shadow-[0_12px_40px_rgba(0,181,226,0.15)] transition-all duration-500 overflow-hidden flex flex-col bg-white dark:bg-[#151515]"
          >
            <div 
              className="absolute inset-[-100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-spin"
              style={{
                background: "conic-gradient(from 90deg at 50% 50%, transparent 0%, rgba(0,181,226,0.3) 20%, #00B5E2 50%, rgba(148,163,184,0.3) 80%, transparent 100%)",
                animationDuration: "4s"
              }}
            />
            <div className="relative flex-1 bg-white dark:bg-[#151515] rounded-[calc(2rem-1.5px)] p-8 flex flex-col z-10 transition-colors duration-500">
              <h4 className="text-xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight mb-2 transition-colors duration-500">{edu.degree}</h4>
            <div className="text-[#00B5E2] font-medium mb-4">{edu.institution}</div>
            <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-[#86868B] dark:text-[#A1A1A6] font-medium gap-1 transition-colors duration-500">
              <span>{edu.dates}</span>
              <span>{edu.location}</span>
            </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
