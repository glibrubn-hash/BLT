"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  count: number;
  variant?: "default" | "success" | "warning" | "error";
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export default function Badge({
  count,
  variant = "default",
  size = "md",
  animated = true,
}: BadgeProps) {
  if (count === 0) return null;

  const variantClasses = {
    default: "bg-blue-500 text-white",
    success: "bg-green-500 text-white",
    warning: "bg-yellow-500 text-black",
    error: "bg-red-500 text-white",
  };

  const sizeClasses = {
    sm: "px-1.5 py-0.5 text-xs",
    md: "px-2 py-1 text-sm",
    lg: "px-3 py-1.5 text-base",
  };

  return (
    <motion.div
      animate={animated ? { scale: [1, 1.1, 1] } : {}}
      transition={animated ? { duration: 2, repeat: Infinity } : {}}
      className={`rounded-full font-semibold inline-flex items-center justify-center ${variantClasses[variant]} ${sizeClasses[size]} glow-blue-subtle`}
    >
      {count > 99 ? "99+" : count}
    </motion.div>
  );
}
