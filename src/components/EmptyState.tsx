"use client";

import { motion } from "framer-motion";

interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  subtitle?: string;
}

export default function EmptyState({
  icon = "💬",
  title,
  description,
  action,
  subtitle,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex-1 flex items-center justify-center text-center p-6"
    >
      <div>
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl mb-4 inline-block"
        >
          {icon}
        </motion.div>
        <h2 className="text-2xl font-semibold text-white mb-2">{title}</h2>
        <p className="text-gray-400 mb-2 text-sm">{description}</p>
        {subtitle && (
          <p className="text-xs text-gray-600 mb-6">{subtitle}</p>
        )}
        {action && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={action.onClick}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all glow-blue-subtle hover:glow-blue"
          >
            {action.label}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
