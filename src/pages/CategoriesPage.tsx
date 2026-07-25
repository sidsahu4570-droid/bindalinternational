import React from 'react';
import { useApp } from '../context/AppContext';
import { mockDb } from '../db/mockDb';
import { 
  Soup, Cpu, Sparkles, FolderHeart, 
  Smile, Home, Brush, Briefcase, PlaneTakeoff 
} from 'lucide-react';

interface CategoryCard {
  name: string;
  slug: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
  bgGlow: string;
}

export const CategoriesPage: React.FC = () => {
  const { navigateTo } = useApp();
  const products = mockDb.getProducts();

  const getProductCount = (categoryName: string) => {
    return products.filter(p => p.category.toLowerCase() === categoryName.toLowerCase()).length;
  };

  const categories: CategoryCard[] = [
    {
      name: 'Kitchen Accessories',
      slug: 'kitchen-accessories',
      desc: 'Matte food dispensers, rotating spice carousels, and premium eco organizers.',
      icon: <Soup size={24} />,
      color: 'text-orange-500',
      bgGlow: 'rgba(249, 115, 22, 0.05)'
    },
    {
      name: 'Home & Living',
      slug: 'home-&-living',
      desc: 'Nordic adjustable LED desktop lightings and smart daily utility mist devices.',
      icon: <Cpu size={24} />,
      color: 'text-blue-500',
      bgGlow: 'rgba(59, 130, 246, 0.05)'
    },
    {
      name: 'Storage & Organization',
      slug: 'storage-&-organization',
      desc: 'Heavy-duty space saver vacuum bags, clothes fabric organizers, and hanging shelves.',
      icon: <FolderHeart size={24} />,
      color: 'text-emerald-500',
      bgGlow: 'rgba(16, 185, 129, 0.05)'
    },
    {
      name: 'Cleaning Products',
      slug: 'cleaning-products',
      desc: 'Microfiber flat floor spin mops, electric tile spin scrubbers, and window squeegees.',
      icon: <Brush size={24} />,
      color: 'text-sky-500',
      bgGlow: 'rgba(14, 165, 233, 0.05)'
    },
    {
      name: 'Bathroom Accessories',
      slug: 'bathroom-accessories',
      desc: 'Wall mount UV toothbrush sterilizers, silicone toilet brushes, and soap savers.',
      icon: <Smile size={24} />,
      color: 'text-pink-500',
      bgGlow: 'rgba(236, 72, 153, 0.05)'
    },
    {
      name: 'Plastic Utility',
      slug: 'plastic-utility',
      desc: 'Collapsible storage crates, leakproof sprayers, and multi-tier bathroom corner racks.',
      icon: <Home size={24} />,
      color: 'text-indigo-500',
      bgGlow: 'rgba(99, 102, 241, 0.05)'
    },
    {
      name: 'Travel Accessories',
      slug: 'travel-accessories',
      desc: 'Waterproof packing packing cubes, memory foam support pillows, and digital scales.',
      icon: <PlaneTakeoff size={24} />,
      color: 'text-rose-500',
      bgGlow: 'rgba(244, 63, 94, 0.05)'
    },
    {
      name: 'Office Essentials',
      slug: 'office-essentials',
      desc: 'Ergonomic seat desk support cushions, felt desk protective mats, and laptop stands.',
      icon: <Briefcase size={24} />,
      color: 'text-violet-500',
      bgGlow: 'rgba(139, 92, 246, 0.05)'
    },
    {
      name: 'Festival & Gift Items',
      slug: 'festival-&-gift-items',
      desc: 'Decorative LED copper wire string fairy lights, soy wax scented candles, and brass oil diyas.',
      icon: <Sparkles size={24} />,
      color: 'text-amber-500',
      bgGlow: 'rgba(245, 158, 11, 0.05)'
    },
    {
      name: 'Household Essentials',
      slug: 'household-essentials',
      desc: 'Double-walled smart vacuum temperature flasks and rechargeable water dispensers.',
      icon: <Sparkles size={24} />,
      color: 'text-teal-500',
      bgGlow: 'rgba(20, 184, 166, 0.05)'
    }
  ];

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-grid">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Title Header */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Wholesale Categories
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Browse Sourcing Verticals
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Discover bulk quantities and direct distribution rates grouped by business niche and consumer product lines.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => {
            const count = getProductCount(cat.slug) || getProductCount(cat.name.split(' ')[0]);
            
            return (
              <div
                key={idx}
                onClick={() => navigateTo('category-detail', { slug: cat.slug })}
                style={{ backgroundColor: 'white' }}
                className="group relative rounded-3xl p-8 border border-gray-100 hover:border-accent/20 hover:shadow-premium hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[220px]"
              >
                {/* Background colored hover glow */}
                <div 
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ backgroundColor: cat.bgGlow }}
                />

                <div className="relative z-10 flex justify-between items-start">
                  <div className={`w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center ${cat.color} group-hover:scale-105 duration-300 transition-transform`}>
                    {cat.icon}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 bg-secondary border px-3 py-1 rounded-lg">
                    {count} {count === 1 ? 'Product' : 'Products'}
                  </span>
                </div>

                <div className="relative z-10 mt-6">
                  <h3 className="font-extrabold text-lg text-primary mb-2 group-hover:text-accent transition-colors leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    {cat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
