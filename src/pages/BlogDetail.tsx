import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Blog } from '../types';
import { mockDb } from '../db/mockDb';
import { ArrowLeft, Calendar, User, Clock, ShieldCheck, Code } from 'lucide-react';

export const BlogDetail: React.FC = () => {
  const { routeParams, navigateTo } = useApp();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [showSchema, setShowSchema] = useState(false);

  useEffect(() => {
    const slug = routeParams.slug;
    if (slug) {
      const found = mockDb.getBlogs().find(b => b.slug === slug);
      if (found) {
        setBlog(found);
      } else {
        navigateTo('blog');
      }
    } else {
      navigateTo('blog');
    }
  }, [routeParams]);

  if (!blog) return null;

  // JSON-LD Mock Schema
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "image": [blog.image],
    "datePublished": blog.date,
    "author": {
      "@type": "Person",
      "name": blog.author,
      "jobTitle": "Sourcing Specialist"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Bindal International",
      "logo": {
        "@type": "ImageObject",
        "url": "https://bindalinternational.com/logo.png"
      }
    },
    "description": blog.summary,
    "keywords": blog.keywords.join(', ')
  };

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-grid">
      <div className="max-w-4xl mx-auto px-6 w-full">
        
        {/* Back Link */}
        <button 
          onClick={() => navigateTo('blog')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-accent uppercase tracking-widest mb-10 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Sourcing Blogs</span>
        </button>

        {/* Blog Post Header */}
        <div className="mb-8">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-3 py-1.5 rounded-lg mb-4 inline-block">
            {blog.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight leading-tight mb-6">
            {blog.title}
          </h1>

          <div className="flex flex-wrap gap-5 text-xs text-gray-400 font-bold uppercase border-y border-gray-100 py-4.5">
            <span className="flex items-center gap-1.5"><Calendar size={13} className="text-accent" /> {blog.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={13} className="text-accent" /> {blog.readTime}</span>
            <span className="flex items-center gap-1.5"><User size={13} className="text-accent" /> By {blog.author}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden aspect-[21/9] bg-secondary border border-gray-100 shadow-sm mb-12">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Content Body */}
        <article className="prose prose-sm max-w-none text-gray-500 font-medium leading-relaxed flex flex-col gap-6 mb-12">
          {blog.content.split('\n\n').map((paragraph, index) => {
            const trimmed = paragraph.trim();
            if (!trimmed) return null;
            
            // Render Heading 2
            if (trimmed.startsWith('##')) {
              return (
                <h3 key={index} className="text-xl font-extrabold text-primary mt-6 mb-2">
                  {trimmed.replace('##', '').trim()}
                </h3>
              );
            }

            // Render Heading 1
            if (trimmed.startsWith('#')) {
              return (
                <h2 key={index} className="text-2xl font-extrabold text-primary mt-4 mb-2">
                  {trimmed.replace('#', '').trim()}
                </h2>
              );
            }

            // Render Bullet points
            if (trimmed.startsWith('*') || trimmed.startsWith('-')) {
              return (
                <ul key={index} className="list-disc pl-6 flex flex-col gap-1 text-xs">
                  {trimmed.split('\n').map((li, i) => (
                    <li key={i}>{li.replace(/^[\*\-\s]+/, '').trim()}</li>
                  ))}
                </ul>
              );
            }

            return (
              <p key={index} className="text-xs text-gray-500 font-sans leading-relaxed">
                {trimmed}
              </p>
            );
          })}
        </article>

        {/* Keywords / Tags */}
        <div className="border-t border-gray-100 pt-6 mb-12">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-3">SEO Keywords</span>
          <div className="flex flex-wrap gap-2">
            {blog.keywords.map((tag) => (
              <span 
                key={tag} 
                className="bg-secondary text-primary font-bold text-[10px] uppercase py-1.5 px-3 rounded-lg border border-gray-150"
              >
                #{tag.replace(/\s+/g, '')}
              </span>
            ))}
          </div>
        </div>

        {/* Premium JSON-LD SEO Schema Previewer */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-premium text-left">
          <button
            onClick={() => setShowSchema(!showSchema)}
            className="w-full flex items-center justify-between text-xs font-bold text-primary hover:text-accent transition-colors"
          >
            <div className="flex items-center gap-2">
              <Code size={16} className="text-accent" />
              <span>JSON-LD SEO Structured Metadata</span>
            </div>
            <span className="text-[9px] font-bold bg-accent/5 text-accent px-2.5 py-1 rounded-md uppercase tracking-wider">
              {showSchema ? 'Hide Code' : 'Inspect Schema'}
            </span>
          </button>
          
          {showSchema && (
            <div className="mt-4 bg-dark text-gray-300 font-mono text-[10px] p-5 rounded-2xl overflow-x-auto shadow-inner leading-relaxed border border-gray-800">
              <pre>{JSON.stringify(jsonLdSchema, null, 2)}</pre>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
