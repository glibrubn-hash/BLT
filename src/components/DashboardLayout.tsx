"use client";

import { ReactNode, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Redirect to login if not authenticated
    if (!isAuthenticated()) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!mounted) return null;

  return (
    <div className="h-screen flex bg-[#0a0a0a] overflow-hidden">
      {/* Sidebar */}
      <motion.div
        className="bg-[#121212] border-r border-[#2a2a2a] flex flex-col"
        animate={{ width: sidebarOpen ? 280 : 60 }}
        transition={{ duration: 0.3 }}
      >
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} onLogout={logout} />
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
}
