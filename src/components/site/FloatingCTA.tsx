import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export function FloatingCTA() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 18 }}
      className="fixed bottom-5 right-5 z-40"
    >
      <Link to="/contact" className="group relative flex items-center">
        <span className="absolute inset-0 rounded-full bg-brass animate-ping opacity-30" />
        <span className="relative h-14 pl-5 pr-2 rounded-full bg-ink text-surface flex items-center gap-3 shadow-elevated group-hover:bg-ink-soft transition-colors">
          <span className="text-sm hidden sm:inline">Schedule inspection</span>
          <span className="h-10 w-10 rounded-full bg-brass text-ink flex items-center justify-center">
            <Calendar className="h-4 w-4" />
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
