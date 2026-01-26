import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card fixed top-4 left-4 right-4 z-50 px-6 py-4 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        <img
          src="/logo.jpg"
          alt="Company logo"
          className="h-8 w-auto object-contain"
          loading="lazy"
        />
      </div>

      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm text-muted-foreground hidden sm:block">
          AI-Powered Audits
        </span>
      </div>
    </motion.header>
  );
};

export default Header;
