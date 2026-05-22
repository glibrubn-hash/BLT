"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import DashboardLayout from "@/components/DashboardLayout";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!mounted) return null;

  return (
    <DashboardLayout>
      <motion.div
        className="flex-1 overflow-y-auto bg-[#0a0a0a] border-l border-[#2a2a2a]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-2xl mx-auto p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-gray-400">Manage your preferences and account</p>
          </div>

          {/* Settings Sections */}
          <div className="space-y-8">
            {/* Appearance */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="border border-[#2a2a2a] rounded-lg p-6 bg-[#121212] hover:border-blue-500/30 transition-colors glow-blue-subtle hover:glow-blue"
            >
              <h2 className="text-lg font-semibold text-white mb-4">
                Appearance
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400">Accent Color</label>
                  <div className="mt-2 flex gap-2">
                    {["#3b82f6", "#06b6d4", "#8b5cf6", "#ec4899"].map(
                      (color) => (
                        <button
                          key={color}
                          className="w-8 h-8 rounded-lg border-2 border-[#2a2a2a] transition-all hover:border-white"
                          style={{ backgroundColor: color }}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Notifications */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="border border-[#2a2a2a] rounded-lg p-6 bg-[#121212]"
            >
              <h2 className="text-lg font-semibold text-white mb-4">
                Notifications
              </h2>
              <div className="space-y-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded bg-[#1a1a1a] border-[#2a2a2a] checked:bg-blue-500"
                  />
                  <span className="ml-3 text-gray-300 text-sm">
                    Enable notifications
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded bg-[#1a1a1a] border-[#2a2a2a] checked:bg-blue-500"
                  />
                  <span className="ml-3 text-gray-300 text-sm">
                    Enable sound
                  </span>
                </label>
              </div>
            </motion.section>

            {/* Privacy & Security */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="border border-[#2a2a2a] rounded-lg p-6 bg-[#121212]"
            >
              <h2 className="text-lg font-semibold text-white mb-4">
                Privacy & Security
              </h2>
              <div className="space-y-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded bg-[#1a1a1a] border-[#2a2a2a] checked:bg-blue-500"
                  />
                  <span className="ml-3 text-gray-300 text-sm">
                    Private profile
                  </span>
                </label>
              </div>
            </motion.section>

            {/* Danger Zone */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="border border-red-500/30 rounded-lg p-6 bg-red-500/5"
            >
              <h2 className="text-lg font-semibold text-red-400 mb-4">
                Danger Zone
              </h2>
              <button
                onClick={() => {
                  logout();
                  router.push("/login");
                }}
                className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm"
              >
                Logout
              </button>
            </motion.section>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
