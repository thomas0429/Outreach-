import fs from 'fs'; import path from 'path'; import matter from 'gray-matter';
const postsDir = path.join(process.cwd(), 'content/posts');
export type Post = { slug: string; title: string; date: string; description: string; content: string; };
export function getAllPosts(): Post[] {
  const files = fs.readdirSync(postsDir);
  return files.map(fileName => {
    const slug = fileName.replace(/\.mdx$/, '');
    const filePath = path.join(postsDir, fileName);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    return { slug, title: data.title, date: data.date, description: data.description, content };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
