'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl text-center"
      >
        <motion.h1
          className="mb-4 text-6xl font-bold tracking-tight sm:text-8xl"
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          Quiz App
        </motion.h1>

        <motion.p
          className="mb-12 text-xl text-white/80 sm:text-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Interactive Real-Time Quizzes
        </motion.p>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 sm:gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {/* Join Game Card */}
          <Link href="/game/join">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 p-1"
            >
              <div className="flex h-64 flex-col items-center justify-center rounded-3xl bg-white/10 backdrop-blur-sm transition-colors group-hover:bg-white/20">
                <div className="mb-4 text-6xl">🎮</div>
                <h2 className="text-3xl font-bold">Join Game</h2>
                <p className="mt-2 text-white/80">Enter PIN to play</p>
              </div>
            </motion.div>
          </Link>

          {/* Host Game Card */}
          <Link href="/login">
            <motion.div
              whileHover={{ scale: 1.05, rotate: -1 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 p-1"
            >
              <div className="flex h-64 flex-col items-center justify-center rounded-3xl bg-white/10 backdrop-blur-sm transition-colors group-hover:bg-white/20">
                <div className="mb-4 text-6xl">👨‍🏫</div>
                <h2 className="text-3xl font-bold">Host Game</h2>
                <p className="mt-2 text-white/80">Create & manage quizzes</p>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        <motion.div
          className="mt-12 text-sm text-white/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p>Built with Next.js, PostgreSQL, Socket.io & Framer Motion</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
