import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ isDark, toggle }: { isDark: boolean; toggle: () => void }) {
  return (
    <button
      id="theme-toggle"
      onClick={toggle}
      className={`fixed top-6 right-6 z-50 w-14 h-8 rounded-full p-1 transition-colors duration-500 ease-in-out focus:outline-none shadow-sm ${
        isDark ? "bg-[#00B5E2]" : "bg-[#E5E5EA]"
      }`}
      aria-label="Toggle Dark Mode"
    >
      <motion.div
        className="w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-[#00B5E2]" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-[#86868B]" />
        )}
      </motion.div>
    </button>
  );
}
