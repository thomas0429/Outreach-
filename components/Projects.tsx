'use client';
import { motion } from 'framer-motion';
const projects = [
  { title: "Project One", desc: "Modern SaaS dashboard with real-time analytics." },
  { title: "Project Two", desc: "E-commerce platform with stunning animations." },
  { title: "Project Three", desc: "AI-powered content creation tool." },
];
export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-zinc-100 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-bold mb-16 text-center">Featured Projects</motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.03, y: -8 }} className="bg-white dark:bg-zinc-800 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-500 transition cursor-pointer">
              <div className="h-52 bg-zinc-200 dark:bg-zinc-700 rounded-2xl mb-6" />
              <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
