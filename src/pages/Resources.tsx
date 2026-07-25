import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Blog } from '../types';
import { mockDb } from '../db/mockDb';
import { Search, BookOpen, Clock, Calendar, ArrowLeft, ArrowRight, Share2, Sparkles } from 'lucide-react';

export const Resources: React.FC = () => {
  const { showToast } = useApp();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Active reading blog
  const [activeBlog, setActiveBlog] = useState<Blog | null>(null);

  useEffect(() => {
    setBlogs(mockDb.getBlogs());
  }, []);

  const categories = ['All', 'Amazon Selling', 'Product Sourcing', 'Flipkart Reselling', 'Business Growth'];

  // Filtering
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = 
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleShare = (e: React.MouseEvent, blog: Blog) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: blog.summary,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/#resources?slug=${blog.slug}`);
      showToast('Article link copied to clipboard.', 'success');
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-6">
        
        {activeBlog ? (
          /* SINGLE BLOG POST VIEW */
          <div className="max-w-3xl mx-auto animate-in fade-in duration-300">
            {/* Back Button */}
            <button 
              onClick={() => setActiveBlog(null)}
              className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-accent uppercase tracking-widest mb-10 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Sourcing Guides</span>
            </button>

            {/* Header info */}
            <div className="mb-8">
              <div className="flex items-center gap-3 text-xs font-bold text-accent uppercase mb-3">
                <span className="bg-accent/5 border border-accent/15 px-3 py-1 rounded-full">{activeBlog.category}</span>
                <span>•</span>
                <span>{activeBlog.readTime}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight leading-tight mb-4">
                {activeBlog.title}
              </h1>
              
              <div className="flex items-center gap-3 text-xs font-semibold text-gray-500 mt-4 border-y border-gray-100 py-3.5">
                <span className="bg-secondary px-2.5 py-1 rounded-md text-primary font-bold">Author: {activeBlog.author}</span>
                <span>Published: {activeBlog.date}</span>
                
                <button
                  onClick={(e) => handleShare(e, activeBlog)}
                  className="ml-auto flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Share2 size={13} />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Big cover image */}
            <div className="w-full h-80 rounded-3xl overflow-hidden mb-10 shadow-premium">
              <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
            </div>

            {/* Render formatted markdown body content */}
            <article className="prose prose-sm max-w-none text-gray-600 leading-relaxed font-medium flex flex-col gap-6">
              {activeBlog.content.split('\n\n').map((paragraph, index) => {
                const cleanText = paragraph.trim();
                
                if (cleanText.startsWith('# ')) {
                  return <h2 key={index} className="text-2xl font-extrabold text-primary mt-6 mb-2">{cleanText.replace('# ', '')}</h2>;
                }
                if (cleanText.startsWith('## ')) {
                  return <h3 key={index} className="text-lg font-extrabold text-primary mt-4 mb-2">{cleanText.replace('## ', '')}</h3>;
                }
                if (cleanText.startsWith('* ') || cleanText.startsWith('- ')) {
                  return (
                    <ul key={index} className="list-disc pl-6 flex flex-col gap-2">
                      {cleanText.split('\n').map((li, i) => (
                        <li key={i}>{li.replace(/^[*\-]\s+/, '')}</li>
                      ))}
                    </ul>
                  );
                }
                if (cleanText.startsWith('> ') || cleanText.startsWith('* Tip:')) {
                  return (
                    <div key={index} className="bg-secondary/60 border-l-4 border-accent p-4.5 rounded-r-xl italic my-4 text-xs font-semibold text-gray-500">
                      {cleanText.replace(/^>\s+/, '')}
                    </div>
                  );
                }
                
                return <p key={index}>{cleanText}</p>;
              })}
            </article>

            {/* Simulated Google SEO Metadata Inspection Card */}
            <div className="bg-secondary/40 border border-gray-100 rounded-3xl p-6 mt-16 text-left shadow-sm">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-primary mb-3 flex items-center gap-1.5">
                <Sparkles size={14} className="text-accent" />
                <span>SEO Schema Verification (JSON-LD Node)</span>
              </h4>
              <p className="text-[10px] text-gray-400 font-semibold mb-4 leading-relaxed">
                This diagnostic card displays the structured schema data injected into this document context to rank in Google Rich Snippets for wholesale buyers.
              </p>
              
              <pre className="bg-dark text-emerald-400 p-4 rounded-xl text-[10px] font-mono overflow-x-auto">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": activeBlog.title,
  "description": activeBlog.metaDescription,
  "image": activeBlog.image,
  "datePublished": activeBlog.date,
  "author": {
    "@type": "Person",
    "name": activeBlog.author
  },
  "publisher": {
    "@type": "Organization",
    "name": "Bindal International",
    "logo": "https://bindal.in/logo.png"
  },
  "keywords": activeBlog.keywords.join(', ')
}, null, 2)}
              </pre>
            </div>

          </div>
        ) : (
          /* BLOG LIST VIEW */
          <div>
            {/* Header info */}
            <div className="text-center mb-12 max-w-lg mx-auto">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
                Knowledge resources
              </span>
              <h2 className="text-3xl font-extrabold text-primary tracking-tight">
                Sourcing & E-commerce Insights
              </h2>
              <p className="text-xs text-gray-500 mt-2 font-medium">
                Wholesale business strategies, Amazon FBA sourcing tips, import logistics, and business optimization logs.
              </p>
            </div>

            {/* Filter controls row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-200 pb-6 mb-10">
              {/* Category tags */}
              <div className="flex flex-wrap gap-2.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs font-semibold px-4.5 py-2.5 rounded-xl border transition-all ${
                      selectedCategory === cat
                        ? 'bg-primary border-primary text-white shadow-premium'
                        : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-accent"
                />
                <Search size={14} className="absolute left-3.5 top-3.5 text-gray-400" />
              </div>
            </div>

            {/* Article Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredBlogs.map((blog) => (
                <div
                  key={blog.id}
                  onClick={() => setActiveBlog(blog)}
                  className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-premium hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div className="w-full h-52 relative overflow-hidden">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform hover:scale-103 duration-500" />
                    <span className="absolute top-4 left-4 bg-primary text-white text-[9px] uppercase font-bold tracking-wider px-3 py-1 rounded-md">
                      {blog.category}
                    </span>
                  </div>

                  <div className="p-6 text-left flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase mb-3">
                        <span className="flex items-center gap-1"><Calendar size={11} />{blog.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Clock size={11} />{blog.readTime}</span>
                      </div>
                      
                      <h3 className="font-extrabold text-lg text-primary leading-snug line-clamp-2 hover:text-accent transition-colors mb-2.5">
                        {blog.title}
                      </h3>
                      
                      <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6 line-clamp-3">
                        {blog.summary}
                      </p>
                    </div>

                    <div className="border-t border-gray-50 pt-4 flex items-center justify-between mt-auto">
                      <span className="text-[10px] font-bold text-gray-400 uppercase">Author: {blog.author}</span>
                      
                      <button className="text-xs font-bold text-accent hover:text-primary transition-colors inline-flex items-center gap-1.5 group">
                        <span>Read Article</span>
                        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {filteredBlogs.length === 0 && (
              <div className="bg-white rounded-3xl p-16 border border-gray-100 shadow-premium text-center">
                <BookOpen size={32} className="text-gray-400 mx-auto mb-4" />
                <h4 className="font-extrabold text-lg text-primary mb-1">No articles found</h4>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  Try adjusting your search criteria or switching categories to explore the sourcing guides.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
