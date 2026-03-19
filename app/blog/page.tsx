import { getAllPosts } from '@/lib/blog';
import BlogPageClient from './BlogPageClient';

export default function BlogPage() {
  const allPosts = getAllPosts();

  return <BlogPageClient posts={allPosts} />;
}

