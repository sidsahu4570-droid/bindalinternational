import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockDb } from '../db/mockDb';
import { Search, Calendar, User, Clock, ArrowRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const { navigateTo } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const blogs = mockDb.getBlogs();
  const categories = ['All', 'Amazon Selling', 'Product Sourcing', 'Logistics & Cargo', 'Accounting & GST', 'Retail Strategy'];

  // Filter logic
  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          blog.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || blog.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-grid">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Title Header */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Sourcing Insights
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Wholesale Business Blogs
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Read expert guidelines on e-commerce compliance, tax filing, and shipping strategies to optimize your retail margins.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-premium mb-12 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Category Pills */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-bold px-4 py-2 rounded-xl transition-all whitespace-nowrap border ${
                  activeCategory === cat
                    ? 'bg-primary border-primary text-white'
                    : 'bg-secondary border-gray-100 text-gray-500 hover:border-accent hover:text-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search sourcing articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-secondary border border-gray-100 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-accent w-full"
            />
            <Search size={14} className="absolute left-3.5 top-3.5 text-gray-400" />
          </div>

        </div>

        {/* Blogs Feed */}
        {filteredBlogs.length === 0 ? (
          <div className="bg-white border rounded-3xl p-16 text-center shadow-premium max-w-md mx-auto">
            <h4 className="font-bold text-primary mb-2">No Articles Found</h4>
            <p className="text-xs text-gray-500">Try adjusting your category filters or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredBlogs.map((blog) => (
              <div 
                key={blog.id}
                onClick={() => navigateTo('blog-detail', { slug: blog.slug })}
                className="bg-white rounded-3xl p-6 border border-gray-100 hover:border-accent/15 hover:shadow-premium group transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Banner Photo */}
                  <div className="rounded-2xl overflow-hidden aspect-[16/9] mb-6 bg-secondary border border-gray-50 relative">
                    <img 
                      src={blog.image} 
                      alt={blog.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-[9px] font-extrabold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                      {blog.category}
                    </div>
                  </div>

                  <div className="text-left">
                    <div className="flex gap-4 text-[10px] font-bold text-gray-400 uppercase mb-3.5">
                      <span className="flex items-center gap-1"><Calendar size={10} /> {blog.date}</span>
                      <span className="flex items-center gap-1"><Clock size={10} /> {blog.readTime}</span>
                    </div>

                    <h3 className="font-extrabold text-lg text-primary leading-snug mb-3 group-hover:text-accent transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-3 mb-6">
                      {blog.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                    <User size={10} className="text-accent" />
                    <span>By {blog.author.split(',')[0]}</span>
                  </span>

                  <span className="text-xs font-bold text-accent group-hover:text-primary transition-colors flex items-center gap-1.5">
                    <span>Read Article</span>
                    <ArrowRight size={13} />
                  </span>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
