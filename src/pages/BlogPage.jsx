import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui';
import { Calendar, Clock, ArrowUpRight, BookOpen, Search, X } from 'lucide-react';
import { BLOG_POSTS, BLOG_CATEGORIES } from '../data/blogData';

export default function BlogPage({ onOpenAuditModal }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="">
      
      <PageHeader
      
        title={<>Guides for creators</>}
      
        intro={<>Plain guides on Facebook monetization, restricted Pages and appeals, YouTube Partner Program rules and TikTok Creator Rewards.</>}
      
      />

      {/* 2. Blog Search & Filter */}
      <section className="py-16 ">
        <div className="wrap">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
            
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {BLOG_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-surface text-ink-muted hover:text-foreground hover:bg-background border border-border'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-border text-xs text-foreground  focus:outline-none focus:border-brand"
              />
            </div>

          </div>

          {/* Grid of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group rounded-xl overflow-hidden bg-white border border-border border-border shadow-sm hover:shadow-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-background">
                    <img
                      src={post.imageSmall || post.image}
                      srcSet={post.imageSmall ? `${post.imageSmall} 400w, ${post.image} 1200w` : undefined}
                      sizes={post.imageSmall ? '(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw' : undefined}
                      alt={post.imageAlt || post.title}
                      width="800"
                      height="416"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1C1E21]/80 text-white border border-white/20">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center space-x-3 text-xs text-ink-muted mb-3">
                      <span className="flex items-center">
                        <Calendar size={13} className="mr-1 text-ink-muted" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center">
                        <Clock size={13} className="mr-1 text-ink-muted" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground group-text-primary-ink transition-colors line-clamp-2 leading-snug mb-3">
                      {post.slug ? <Link to={`/blog/${post.slug}`} className="hover:underline underline-offset-4">{post.title}</Link> : post.title}
                    </h3>

                    <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {post.tags.map((t, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded bg-background text-ink-muted">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-border mt-4">
                  {post.slug ? (
                    <Link
                      to={`/blog/${post.slug}`}
                      aria-label={`Read the full article: ${post.title}`}
                      className="w-full mt-4 flex items-center justify-between text-xs font-bold text-primary-ink transition-colors"
                    >
                      <span>Read full article</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ) : (
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="w-full mt-4 flex items-center justify-between text-xs font-bold text-primary-ink group-text-primary-ink transition-colors cursor-pointer"
                  >
                    <span>Read Article Summary</span>
                    <ArrowUpRight size={15} />
                  </button>
                  )}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60  animate-in fade-in duration-200">
          <div className="bg-white border border-border rounded-xl max-w-2xl w-full p-6 sm:p-8 relative shadow-sm">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-background text-ink-muted hover:text-foreground flex items-center justify-center cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-soft text-primary-ink mb-3 border border-border">
              {selectedPost.category}
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 leading-snug">
              {selectedPost.title}
            </h3>

            <div className="text-xs text-ink-muted mb-4 flex items-center space-x-3">
              <span>By {selectedPost.author}</span>
              <span>•</span>
              <span>{selectedPost.date}</span>
            </div>

            <div className="rounded-xl overflow-hidden mb-6 h-56 bg-background">
              <img src={selectedPost.image} alt={selectedPost.title} width="800" height="448" decoding="async" className="w-full h-full object-cover" />
            </div>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-6">
              {selectedPost.excerpt}
            </p>

            <div className="p-4 rounded-xl bg-brand-soft border border-border mb-6 text-xs text-primary-ink">
              <strong>Key Takeaway:</strong> Staying within platform rules protects creator revenue, and nobody can honestly guarantee the outcome of an appeal.
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setSelectedPost(null);
                  onOpenAuditModal();
                }}
                className="flex-1 py-3 px-6 rounded-xl font-bold text-white bg-primary text-sm text-center cursor-pointer shadow-sm"
              >
                Discuss Strategy with Team
              </button>
              <button
                onClick={() => setSelectedPost(null)}
                className="py-3 px-6 rounded-xl font-semibold text-ink-muted bg-background hover:bg-secondary-hover text-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
