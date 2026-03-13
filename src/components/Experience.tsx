import { motion } from "motion/react";
import { resumeData } from "../data";

export function Experience() {
  return (
    <section id="experience" className="py-16">
      <h3 className="text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-10 text-center transition-colors duration-500">Experience</h3>
      <div className="space-y-8">
        {resumeData.experience.map((exp, index) => (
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
            <div className="relative flex-1 bg-white dark:bg-[#151515] rounded-[calc(2rem-1.5px)] p-8 md:p-12 flex flex-col z-10 transition-colors duration-500">
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-6 gap-2">
              <div>
                <h4 className="text-2xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight transition-colors duration-500">{exp.role}</h4>
                <div className="text-lg font-medium text-[#00B5E2] mt-1">{exp.company}</div>
              </div>
              <div className="text-[#86868B] dark:text-[#A1A1A6] font-medium transition-colors duration-500">{exp.dates}</div>
            </div>
            {exp.bullets.length > 0 && (
              <ul className="space-y-4">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="text-[#1D1D1F] dark:text-[#E8E8ED] leading-relaxed flex gap-4 transition-colors duration-500">
                    <span className="text-[#86868B] dark:text-[#A1A1A6] select-none transition-colors duration-500">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
