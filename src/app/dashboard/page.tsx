"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useChatStore } from "@/store/chatStore";
import DashboardLayout from "@/components/DashboardLayout";
import EmptyState from "@/components/EmptyState";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { currentChat, messages } = useChatStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading chats
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <DashboardLayout>
      <motion.div
        className="flex-1 flex flex-col bg-[#0a0a0a] border-l border-[#2a2a2a]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {currentChat ? (
          // Chat View
          <div className="w-full h-full flex flex-col">
            <div className="p-6 border-b border-[#2a2a2a] flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {currentChat.name || "Direct Message"}
                </h2>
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
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-center">
                  <div>
                    <p className="text-3xl mb-2">💬</p>
                    <p className="text-gray-500">No messages yet</p>
                    <p className="text-xs text-gray-600 mt-1">Start the conversation</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start mb-4"
                    >
                      <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] hover:border-blue-500/30 transition-all">
                        <p className="text-white text-sm break-words">{msg.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
            {/* Input */}
            <div className="p-4 border-t border-[#2a2a2a]">
              <div className="flex gap-3 items-end">
                <button className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors text-gray-400 hover:text-white">
                  📎
                </button>
                <input
                  type="text"
                  placeholder="Message..."
                  className="flex-1 px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all"
                />
                <button className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all glow-blue-subtle hover:glow-blue">
                  ✓
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Empty State
          <EmptyState
            title="Welcome to BLT Messenger"
            description="Select a chat or start a new conversation"
            subtitle="Connect with friends instantly"
            action={{
              label: "Create Chat",
              onClick: () => {
                // Open create chat modal
              },
            }}
          />
        )}
      </motion.div>
    </DashboardLayout>
  );
}
