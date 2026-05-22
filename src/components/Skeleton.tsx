"use client";

import { motion } from "framer-motion";

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  circle?: boolean;
  count?: number;
  className?: string;
}

export default function Skeleton({
  width = "100%",
  height = "20px",
  circle = false,
  count = 1,
  className = "",
}: SkeletonProps) {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="space-y-3">
      {skeletons.map((i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            width,
            height,
            borderRadius: circle ? "50%" : "8px",
          }}
          className={`bg-[#1a1a1a] border border-[#2a2a2a] ${className}`}
        />
      ))}
    </div>
  );
}
