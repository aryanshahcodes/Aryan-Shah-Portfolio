import { motion } from "motion/react";
import { resumeData } from "../data";
import { Mail, Phone, MapPin, Linkedin, Globe, Github, Instagram, Download } from "lucide-react";

export function Hero() {
  const getIcon = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName === 'linkedin') return Linkedin;
    if (lowerName === 'github') return Github;
    if (lowerName === 'instagram') return Instagram;
    return Globe;
  };

  return (
    <section className="pt-32 pb-20 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-4 transition-colors duration-500">
          {resumeData.basics.name}
        </h1>
        <h2 className="text-xl md:text-3xl font-medium text-[#86868B] dark:text-[#A1A1A6] tracking-tight mb-6 transition-colors duration-500">
          {resumeData.basics.title}
        </h2>
        <p className="text-lg text-[#1D1D1F] dark:text-[#E8E8ED] max-w-2xl mx-auto mb-10 leading-relaxed transition-colors duration-500">
          {resumeData.basics.summary}
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-[#1D1D1F] dark:text-[#E8E8ED] transition-colors duration-500">
          <a href={`mailto:${resumeData.basics.email}`} className="flex items-center gap-2 hover:text-[#00B5E2] dark:hover:text-[#00B5E2] transition-colors">
            <Mail className="w-4 h-4" /> {resumeData.basics.email}
          </a>
          <a href={`tel:${resumeData.basics.phone}`} className="flex items-center gap-2 hover:text-[#00B5E2] dark:hover:text-[#00B5E2] transition-colors">
            <Phone className="w-4 h-4" /> {resumeData.basics.phone}
          </a>
          <span className="flex items-center gap-2 text-[#86868B] dark:text-[#A1A1A6] transition-colors duration-500">
            <MapPin className="w-4 h-4" /> {resumeData.basics.location}
          </span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {resumeData.basics.links.map((link, i) => {
            const Icon = getIcon(link.name);
            return (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#F5F5F7] dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-white rounded-full hover:bg-[#00B5E2] dark:hover:bg-[#00B5E2] hover:text-white dark:hover:text-white transition-colors text-sm font-medium shadow-sm hover:shadow-md"
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </motion.a>
            );
          })}
          <motion.a
            id="download-btn"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#00B5E2] text-white rounded-full hover:bg-[#0095BA] transition-colors text-sm font-medium shadow-sm hover:shadow-md cursor-pointer"
          >
            <Download className="w-4 h-4" />
            View & Download Resume
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
