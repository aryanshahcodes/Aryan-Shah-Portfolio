import { resumeData } from "../data";

export function Footer() {
  return (
    <footer className="relative z-10 py-12 text-center border-t border-[#E5E5EA] dark:border-[#2C2C2E] mt-12 mx-6 md:mx-12 transition-colors duration-500">
      <p className="text-[#86868B] dark:text-[#A1A1A6] text-sm font-medium transition-colors duration-500">
        © {new Date().getFullYear()} {resumeData.basics.name}. All rights reserved.
      </p>
    </footer>
  );
}
