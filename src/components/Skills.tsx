import { motion } from "motion/react";
import { resumeData } from "../data";

export function Skills() {
  return (
    <section className="py-16">
      <h3 className="text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-10 text-center transition-colors duration-500">Skills</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {resumeData.skills.map((skillGroup, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, y: -4 }}
            viewport={{ once: true }}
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
              <h4 className="text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-4 transition-colors duration-500">{skillGroup.group}</h4>
            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#E8E8ED] rounded-full text-sm font-medium transition-colors duration-500"
                >
                  {skill}
                </span>
              ))}
            </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
