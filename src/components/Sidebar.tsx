"use client";

import { useAuthStore } from "@/store/authStore";
import { useChatStore } from "@/store/chatStore";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getInitials } from "@/lib/utils";
import Avatar from "./Avatar";
import ProfileCard from "./ProfileCard";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onLogout: () => void;
}

export default function Sidebar({
  isOpen,
  setIsOpen,
  onLogout,
}: SidebarProps) {
  const { user } = useAuthStore();
  const { chats } = useChatStore();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChats = chats.filter(
    (chat) =>
      (chat.name?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      searchQuery === ""
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
        {isOpen && (
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg font-bold text-white"
          >
            BLT
          </motion.h1>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors"
        >
          {isOpen ? "◀" : "▶"}
        </button>
      </div>

      {/* Search */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 border-b border-[#2a2a2a]"
        >
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </motion.div>
      )}

      {/* Chats List */}
      <div className="flex-1 overflow-y-auto">
        {isOpen && filteredChats.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            <p>No chats yet</p>
            <p className="text-xs mt-2">Start a conversation</p>
          </div>
        ) : (
          <div className="p-2">
            {filteredChats.map((chat) => (
              <motion.div
                key={chat.id}
                whileHover={{ x: 4 }}
                className="p-3 hover:bg-[#1a1a1a] rounded-lg cursor-pointer transition-colors mb-1"
              >
                {isOpen ? (
                  <div>
                    <p className="text-sm font-medium text-white truncate">
                      {chat.name || "Direct Message"}
                    </p>
                    {chat.unreadCount > 0 && (
                      <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full mt-1 inline-block">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-xs font-bold text-white">
                    {chat.avatar ? "🔵" : "💬"}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* New Chat Button */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 border-t border-[#2a2a2a]"
        >
          <button className="w-full py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors text-sm glow-blue-subtle hover:glow-blue">
            + New Chat
          </button>
        </motion.div>
      )}

      {/* User Profile */}
      {isOpen && user && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 border-t border-[#2a2a2a]"
        >
          <ProfileCard
            firstName={user.firstName}
            lastName={user.lastName}
            nickname={user.nickname}
            avatar={user.avatar}
            bio={user.bio}
            status={user.status}
            onSettings={() => {
              // Navigate to settings
            }}
            onLogout={onLogout}
          />
        </motion.div>
      )}
    </div>
  );
}
