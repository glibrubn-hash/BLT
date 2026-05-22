"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface MessageReactionsProps {
  reactions: Record<string, string[]>;
  onReact: (emoji: string) => void;
  messageId: string;
}

const EMOJI_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🔥"];

export default function MessageReactions({
  reactions,
  onReact,
  messageId,
}: MessageReactionsProps) {
  const [showPicker, setShowPicker] = useState(false);

  const reactionCounts = Object.entries(reactions).reduce(
    (acc, [emoji, userIds]) => {
      acc[emoji] = userIds.length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {/* Show existing reactions */}
      {Object.entries(reactionCounts).map(([emoji, count]) => (
        <motion.button
          key={emoji}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onReact(emoji)}
          className="px-2 py-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full text-sm hover:border-blue-500/50 transition-colors glow-blue-subtle hover:glow-blue"
        >
          {emoji} {count}
        </motion.button>
      ))}

      {/* Add reaction button */}
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowPicker(!showPicker)}
          className="px-2 py-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full text-sm hover:border-blue-500/50 transition-colors"
        >
          +
        </motion.button>

        {/* Emoji picker */}
        {showPicker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-full mb-2 left-0 bg-[#121212] border border-[#2a2a2a] rounded-lg p-2 flex gap-1 z-50 glow-blue-subtle"
          >
            {EMOJI_REACTIONS.map((emoji) => (
              <motion.button
                key={emoji}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  onReact(emoji);
                  setShowPicker(false);
                }}
                className="text-lg hover:bg-[#1a1a1a] p-1 rounded transition-colors"
              >
                {emoji}
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
