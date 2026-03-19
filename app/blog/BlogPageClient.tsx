'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { BlogPostMetadata } from '@/lib/blog';

interface BlogPageClientProps {
  posts: BlogPostMetadata[];
}

export default function BlogPageClient({ posts }: BlogPageClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = selectedTag === null || post.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [posts, searchQuery, selectedTag]);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 pb-8 md:pt-24 md:pb-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-lichen/[0.03] rounded-[55%_45%_50%_50%/45%_55%_45%_55%] blur-[80px]" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-accent/6 border border-accent/10 rounded-full mb-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-dim">Journal</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-4">
            Writing & Thoughts
          </h1>
          <p className="text-lg text-muted max-w-2xl leading-relaxed mb-8">
            Tutorials, insights, and notes about web development and technology.
          </p>
          <div className="divider-accent" />
        </div>
      </section>

      {/* Search + Posts */}
      <section className="py-12 md:py-16 pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-md mb-8">
            <Input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {allTags.length > 0 && (
            <div className="mb-14">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTag(null)}
                  className={`px-5 py-2.5 text-sm rounded-full transition-all duration-300 ${
                    selectedTag === null
                      ? 'bg-primary text-white shadow-md shadow-primary/10'
                      : 'bg-card text-muted border border-border hover:border-primary/25'
                  }`}
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-5 py-2.5 text-sm rounded-full transition-all duration-300 ${
                      selectedTag === tag
                        ? 'bg-primary text-white shadow-md shadow-primary/10'
                        : 'bg-card text-muted border border-border hover:border-primary/25'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredPosts.length > 0 ? (
            <div className="space-y-0 divide-y divide-border">
              {filteredPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group block py-8 first:pt-0 last:pb-0">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8">
                    <div className="shrink-0 md:w-32">
                      <time dateTime={post.date} className="text-xs font-mono text-muted/50 tracking-wide">
                        {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </time>
                      <p className="text-xs font-mono text-muted/30 mt-0.5">{post.readingTime}</p>
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-xl font-semibold text-foreground leading-snug mb-2 group-hover:text-primary transition-colors duration-300">
                        {post.title}
                      </h2>
                      <p className="text-muted text-sm leading-relaxed mb-3">{post.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted italic font-display text-lg">
                {searchQuery || selectedTag ? 'No posts found.' : 'No blog posts yet. Check back soon.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
