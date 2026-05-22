"use client";

import { motion } from "framer-motion";
import Avatar from "./Avatar";

interface ProfileCardProps {
  firstName: string;
  lastName: string;
  nickname: string;
  avatar?: string;
  bio?: string;
  status: string;
  onSettings?: () => void;
  onLogout?: () => void;
}

export default function ProfileCard({
  firstName,
  lastName,
  nickname,
  avatar,
  bio,
  status,
  onSettings,
  onLogout,
}: ProfileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#121212] border border-[#2a2a2a] rounded-lg p-4 space-y-4 hover:border-blue-500/30 transition-colors glow-blue-subtle hover:glow-blue"
    >
      {/* Profile Header */}
      <div className="flex items-center gap-3">
        <Avatar
          firstName={firstName}
          lastName={lastName}
          avatar={avatar}
          size="md"
          status={status as any}
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-white truncate">
            {firstName} {lastName}
          </p>
          <p className="text-xs text-gray-500 truncate">@{nickname}</p>
        </div>
      </div>

      {/* Bio */}
      {bio && (
        <p className="text-xs text-gray-400 line-clamp-2">{bio}</p>
      )}

      {/* Status */}
      <div className="flex items-center gap-2 text-xs">
        <div
          className={`w-2 h-2 rounded-full ${
            status === "online"
              ? "bg-green-500"
              : status === "away"
              ? "bg-yellow-500"
              : "bg-gray-500"
          }`}
        />
        <span className="text-gray-400 capitalize">{status}</span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-[#2a2a2a]">
        <button
          onClick={onSettings}
          className="flex-1 px-3 py-2 text-xs text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors font-medium"
        >
          ⚙️ Settings
        </button>
        <button
          onClick={onLogout}
          className="flex-1 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
        >
          Logout
        </button>
      </div>
    </motion.div>
  );
}
