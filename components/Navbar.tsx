import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="font-bold text-2xl tracking-tighter">YourName</Link>
        <div className="flex gap-8 items-center text-sm">
          <Link href="/blog" className="hover:text-blue-600 transition">Blog</Link>
          <Link href="#projects" className="hover:text-blue-600 transition">Projects</Link>
          <Link href="#skills" className="hover:text-blue-600 transition">Skills</Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
