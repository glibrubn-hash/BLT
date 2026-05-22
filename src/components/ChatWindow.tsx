"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { useChatStore, type Message } from "@/store/chatStore";

interface ChatWindowProps {
  chatId: string;
  chatName: string;
  messages: Message[];
  currentUserId: string;
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export default function ChatWindow({
  chatId,
  chatName,
  messages,
  currentUserId,
  onSendMessage,
  isLoading = false,
}: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [userNames, setUserNames] = useState<Record<string, string>>({});

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="h-full flex flex-col bg-[#0a0a0a] border-l border-[#2a2a2a]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 border-b border-[#2a2a2a] flex items-center justify-between"
      >
        <div>
          <h2 className="text-lg font-semibold text-white">{chatName}</h2>
          <p className="text-xs text-gray-500 mt-1">Active now</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors text-gray-400 hover:text-white">
            📞
          </button>
          <button className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors text-gray-400 hover:text-white">
            ⓘ
          </button>
        </div>
      </motion.div>

      {/* Messages */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 overflow-y-auto p-6 space-y-2"
      >
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div>
              <p className="text-3xl mb-2">💬</p>
              <p className="text-gray-500">No messages yet</p>
              <p className="text-xs text-gray-600 mt-1">Start the conversation</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                id={msg.id}
                content={msg.content}
                senderName={userNames[msg.senderId] || "Unknown"}
                isOwn={msg.senderId === currentUserId}
                timestamp={msg.createdAt}
                type={msg.type}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </motion.div>

      {/* Input */}
      <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
    </div>
  );
}
