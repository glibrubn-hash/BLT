"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if user is already authenticated
    if (isAuthenticated()) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  if (!mounted) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#121212] to-[#0a0a0a] relative overflow-hidden flex items-center justify-center">
      {/* Floating abstract shapes with glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/8 rounded-full blur-3xl animate-pulse glow-blue" style={{ filter: "blur(80px)" }}></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/8 rounded-full blur-3xl animate-pulse glow-cyan" style={{ filter: "blur(80px)", animationDelay: "1s" }}></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/6 rounded-full blur-3xl animate-pulse glow-blue" style={{ filter: "blur(80px)", animationDelay: "2s" }}></div>

      <motion.div
        className="relative z-10 text-center px-4 max-w-2xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo and Title */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="text-6xl font-bold mb-2 tracking-tight">
            <span className="text-white">BLT</span>
            <span className="text-blue-500"> Messenger</span>
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl text-gray-400 font-light mb-12 leading-relaxed"
        >
          Fast communication without distractions.
        </motion.p>

        {/* CTA Button */}
        <motion.div variants={itemVariants} className="mb-8">
          <Link
            href="/register"
            className="inline-flex items-center justify-center px-8 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-all duration-300 glow-blue-subtle hover:glow-blue"
          >
            Get Started
            <span className="ml-2">→</span>
          </Link>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div variants={itemVariants}>
          <p className="text-gray-500 text-sm">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-400 hover:text-blue-300 transition-colors underline"
            >
              Sign in
            </Link>
          </p>
        </motion.div>

        {/* Features hint */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-3 gap-8 text-center text-gray-500 text-sm"
        >
          <div>
            <p className="text-2xl mb-2">⚡</p>
            <p>Instant</p>
          </div>
          <div>
            <p className="text-2xl mb-2">🔒</p>
            <p>Secure</p>
          </div>
          <div>
            <p className="text-2xl mb-2">✨</p>
            <p>Minimal</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
