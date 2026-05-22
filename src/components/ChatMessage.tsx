"use client";

import { motion } from "framer-motion";
import { formatTime } from "@/lib/utils";

interface ChatMessageProps {
  id: string;
  content?: string;
  senderName: string;
  isOwn: boolean;
  timestamp: string;
  type: "text" | "image" | "video" | "audio" | "file";
}

export default function ChatMessage({
  id,
  content,
  senderName,
  isOwn,
  timestamp,
  type,
}: ChatMessageProps) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-4`}
    >
      <div
        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg transition-all duration-200 ${
          isOwn
            ? "bg-blue-500/20 border border-blue-500/40 glow-blue-subtle hover:glow-blue"
            : "bg-[#1a1a1a] border border-[#2a2a2a] hover:border-blue-500/30"
        }`}
      >
        {!isOwn && (
          <p className="text-xs text-gray-400 font-medium mb-1">{senderName}</p>
        )}
        <p className="text-white text-sm break-words">{content}</p>
        <p className={`text-xs mt-1 ${isOwn ? "text-blue-400" : "text-gray-500"}`}>
          {formatTime(timestamp)}
        </p>
      </div>
    </motion.div>
  );
}
