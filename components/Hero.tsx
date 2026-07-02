'use client';
import { motion } from 'framer-motion';
export default function Hero() {
  return (
    <section className="min-h-screen pt-20 flex items-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-7xl font-bold tracking-tighter mb-6">
          Hi, I'm <span className="text-blue-600">Your Name</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-2xl text-zinc-600 dark:text-zinc-400 mb-10">
          Senior Frontend Engineer building beautiful digital experiences.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex gap-4 justify-center">
          <a href="#projects" className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-medium hover:scale-105 transition">See My Work</a>
          <a href="/blog" className="px-8 py-4 border border-zinc-300 dark:border-zinc-700 rounded-2xl font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">Read Blog</a>
        </motion.div>
      </div>
    </section>
  );
}
