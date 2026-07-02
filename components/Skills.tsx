'use client';
import { motion } from 'framer-motion';
const skills = ["TypeScript", "Next.js", "React", "Tailwind CSS", "Framer Motion", "Node.js", "PostgreSQL", "AWS", "Figma"];
export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-bold mb-16 text-center">Skills & Tools</motion.h2>
        <div className="flex flex-wrap gap-4 justify-center">
          {skills.map((skill, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.1 }} className="px-6 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl text-lg font-medium hover:border-blue-500 transition">
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
