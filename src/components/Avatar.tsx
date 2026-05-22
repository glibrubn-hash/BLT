"use client";

import { getInitials } from "@/lib/utils";
import { motion } from "framer-motion";

interface AvatarProps {
  firstName: string;
  lastName: string;
  avatar?: string;
  size?: "sm" | "md" | "lg";
  status?: "online" | "offline" | "away";
  glowing?: boolean;
}

export default function Avatar({
  firstName,
  lastName,
  avatar,
  size = "md",
  status = "online",
  glowing = false,
}: AvatarProps) {
  const initials = getInitials(firstName, lastName);
  
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-16 h-16 text-lg",
  };

  const statusColors = {
    online: "bg-green-500",
    offline: "bg-gray-500",
    away: "bg-yellow-500",
  };

  return (
    <motion.div
      className="relative inline-block"
      whileHover={{ scale: 1.05 }}
    >
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-bold text-white bg-gradient-to-br from-blue-500 to-cyan-500 ${
          glowing ? "glow-blue" : ""
        }`}
      >
        {avatar ? (
          <img
            src={avatar}
            alt={`${firstName} ${lastName}`}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          initials
        )}
      </div>

      {/* Status indicator */}
      {status && (
        <div
          className={`absolute bottom-0 right-0 w-2.5 h-2.5 ${statusColors[status]} rounded-full border-2 border-[#0a0a0a]`}
        />
      )}
    </motion.div>
  );
}
