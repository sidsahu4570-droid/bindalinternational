import React from 'react';
import { useApp } from '../context/AppContext';
import { CountUp } from '../components/CountUp';
import { HeroWarehouse } from '../components/HeroWarehouse';
import { InteractiveMap } from '../components/InteractiveMap';
import { mockDb, TESTIMONIALS_DATA } from '../db/mockDb';
import { 
  ArrowRight, CheckCircle, Sparkles, 
  Building2, Package, Inbox, Phone, Send 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const { navigateTo } = useApp();

  const stats = [
    { value: 10000, suffix: '+', label: 'Retailers Served', percent: 92 },
    { value: 500, suffix: '+', label: 'Wholesale Products', percent: 84 },
    { value: 250, suffix: '+', label: 'Cities Covered', percent: 76 },
    { value: 99, suffix: '%', label: 'On Time Dispatch', percent: 99 },
  ];

  const trustPoints = [
    { title: 'Quality Checked Products', desc: 'Every batch undergoes rigorous quality inspections at our Indore sorting hub prior to dispatch.' },
    { title: 'Competitive Wholesale Pricing', desc: 'Direct sourcing networks allow us to supply products at high-margin manufacturing rates.' },
    { title: 'Fast Dispatch', desc: 'Consignments are packed and handed over to premium freight lines within 24-48 hours.' },
    { title: 'Bulk Availability', desc: 'We maintain deep inventory volumes across 500+ active SKUs to guarantee continuity.' },
    { title: 'GST Billing', desc: 'Full 18% GST invoicing generated automatically, allowing buyers to claim Input Tax Credit.' },
    { title: 'Dedicated Support', desc: 'A dedicated relationship executive coordinates all custom specifications and pricing logs.' },
    { title: 'Secure Packaging', desc: 'Bulk items are wrapped in double-walled corrugated boxes with protective padding to eliminate breakage.' },
    { title: 'Pan India Shipping', desc: 'Partnered with premium express cargo lines (BlueDart, Safexpress) for secure nationwide transport.' }
  ];

  const categories = [
    { name: 'Kitchen Accessories', slug: 'kitchen-accessories', count: 5, img: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=400' },
    { name: 'Home & Living', slug: 'home-&-living', count: 5, img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=400' },
    { name: 'Storage & Organization', slug: 'storage-&-organization', count: 5, img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400' },
    { name: 'Cleaning Products', slug: 'cleaning-products', count: 5, img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=400' },
    { name: 'Bathroom Accessories', slug: 'bathroom-accessories', count: 5, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600' },
    { name: 'Plastic Utility', slug: 'plastic-utility', count: 5, img: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&q=80&w=400' },
    { name: 'Travel Accessories', slug: 'travel-accessories', count: 5, img: 'https://images.unsplash.com/photo-1527853787696-f7be74f2e39a?auto=format&fit=crop&q=80&w=400' },
    { name: 'Office Essentials', slug: 'office-essentials', count: 5, img: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=400' },
    { name: 'Festival & Gift Items', slug: 'festival-&-gift-items', count: 5, img: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=400' },
    { name: 'Household Essentials', slug: 'household-essentials', count: 5, img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=400' }
  ];

  const featuredProducts = mockDb.getProducts().slice(0, 6);
  const featuredBlogs = mockDb.getBlogs().slice(0, 2);

  return (
    <div className="bg-linen">
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden border-b border-gray-150">
        
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 bg-dark z-0">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1600" 
            alt="Cinematic Warehouse" 
            className="w-full h-full object-cover opacity-20 filter grayscale"
          />
          {/* Animated Light Ray */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-transparent animate-light-ray mix-blend-screen pointer-events-none" />
        </div>

        {/* Ambient Glows */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 text-left">
          {/* Typography Overlays */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-[10px] font-mono font-extrabold text-accent tracking-[0.3em] uppercase mb-6 flex items-center gap-2"
            >
              <span>Indore Sourcing Epicenter</span>
              <span>•</span>
              <span className="text-gray-400">ESTD 2021</span>
            </motion.div>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-[6.5rem] xl:text-8xl font-extrabold text-white tracking-tighter leading-[0.9] uppercase"
            >
              Bindal<br />
              <span className="text-gradient-copper">International</span>
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-400 text-xs md:text-sm max-w-md mt-8 font-medium leading-relaxed"
            >
              India's Trusted B2B Wholesale Partner supplying retailers, resellers, distributors, and e-commerce sellers nationwide.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-10 w-full sm:w-auto"
            >
              <button
                onClick={() => navigateTo('catalog')}
                className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-white hover:text-primary text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 shadow-premium flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Products</span>
                <ArrowRight size={14} />
              </button>
              
              <button
                onClick={() => navigateTo('catalogue')}
                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white hover:text-primary text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Download Catalogue</span>
              </button>
            </motion.div>
          </div>

          {/* Right Blueprint Map overlay */}
          <div className="lg:col-span-4 hidden lg:block lg:translate-x-12">
            <HeroWarehouse />
          </div>
        </div>

        {/* Premium Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10">
          <span className="text-[9px] font-mono font-extrabold text-gray-400 tracking-[0.2em] uppercase">SCROLL DOWN</span>
          <div className="w-[1.5px] h-10 bg-gray-700 relative overflow-hidden rounded-full">
            <motion.div 
              animate={{ top: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="absolute left-0 w-full h-1/2 bg-accent"
            />
          </div>
        </div>
      </section>

      {/* 2. Editorial Story Section (Apple Asymmetry) */}
      <section className="py-32 bg-white relative overflow-hidden text-left">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 relative z-10">
            <span className="text-[10px] font-mono font-extrabold text-accent tracking-[0.25em] block mb-3 uppercase">Sourcing Network</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight leading-[1.08] mb-8 uppercase">
              Direct Sourcing Rates for Retail Networks
            </h2>
            
            <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-medium mb-10">
              Bindal International is a trusted B2B wholesale supplier based in Indore, Madhya Pradesh, serving retailers, distributors, Amazon sellers, Flipkart sellers, and businesses across India with quality products at competitive wholesale prices. Our focus is on reliable supply, consistent quality, transparent pricing, and long-term business relationships.
            </p>

            <button
              onClick={() => navigateTo('about')}
              className="px-6 py-3.5 border border-gray-200 hover:border-accent hover:text-accent rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Learn More About Us
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4 relative">
            {/* Background glowing layer */}
            <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-accent/2 rounded-full blur-3xl pointer-events-none" />

            <div className="col-span-7 rounded-2xl overflow-hidden aspect-[4/5] bg-secondary border border-gray-50 shadow-premium relative">
              <img src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=500" alt="Bulk packaging checks" className="w-full h-full object-cover" />
            </div>
            
            <div className="col-span-5 rounded-2xl overflow-hidden aspect-[3/4] bg-secondary border border-gray-50 shadow-premium mt-16 relative">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400" alt="Warehouse sorting racks" className="w-full h-full object-cover" />
            </div>
          </div>

        </div>
      </section>

      {/* 3. Horizontal Categories Slider */}
      <section className="py-32 bg-secondary/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col sm:flex-row justify-between sm:items-end gap-4 text-left">
          <div>
            <span className="text-[10px] font-mono font-extrabold text-accent tracking-[0.25em] block mb-2 uppercase">Sourcing Verticals</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight uppercase">Featured Categories</h3>
          </div>
          <button 
            onClick={() => navigateTo('categories')}
            className="text-xs font-bold text-accent hover:underline uppercase tracking-wider flex items-center gap-1"
          >
            <span>View All Categories</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="flex w-[200%] gap-8 overflow-hidden select-none px-6">
          <div className="flex justify-around min-w-full shrink-0 gap-8 animate-marquee">
            {categories.concat(categories).map((cat, idx) => (
              <div
                key={idx}
                onClick={() => navigateTo('category-detail', { slug: cat.slug })}
                className="bg-white rounded-3xl p-6 border border-gray-150 hover:border-accent/15 hover:shadow-premium transition-all duration-300 cursor-pointer flex flex-col justify-between min-w-[280px]"
              >
                <div className="rounded-2xl overflow-hidden aspect-[16/9] mb-4 border border-gray-50 bg-secondary">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <h4 className="font-extrabold text-sm text-primary leading-tight">{cat.name}</h4>
                  <span className="text-[9px] text-gray-400 font-bold block mt-1 uppercase">{cat.count} Active SKUs</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us (Sculpted Glass cards) */}
      <section className="py-32 bg-white relative bg-blueprint text-left">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-xl mb-20">
            <span className="text-[10px] font-mono font-extrabold text-accent tracking-[0.25em] block mb-2 uppercase">Corporate Standards</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight uppercase">Why Businesses Choose Bindal International</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPoints.map((point, idx) => (
              <div 
                key={idx} 
                className="glass-panel rounded-3xl p-6.5 hover:shadow-glow hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between min-h-[220px]"
              >
                <div className="w-9 h-9 rounded-xl bg-accent/5 flex items-center justify-center text-accent mb-4">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-primary mb-2 leading-tight">{point.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Business Statistics (Animated SVG Circular rings) */}
      <section className="py-32 bg-[#FAFAFA] border-y border-gray-150 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-premium flex flex-col items-center justify-center text-center relative overflow-hidden"
              >
                {/* SVG Progress Ring */}
                <div className="w-20 h-20 mb-4 relative flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="40" cy="40" r="34" fill="none" stroke="#F1F5F9" strokeWidth="3.5" />
                    <motion.circle 
                      cx="40" 
                      cy="40" 
                      r="34" 
                      fill="none" 
                      stroke="#C87A53" 
                      strokeWidth="3.5"
                      strokeDasharray={2 * Math.PI * 34}
                      initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                      whileInView={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - stat.percent / 100) }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      viewport={{ once: true }}
                    />
                  </svg>
                  <span className="absolute font-mono text-sm font-extrabold text-primary">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Product Showcase (Alternating split blocks) */}
      <section className="py-32 bg-white relative text-left">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-[10px] font-mono font-extrabold text-accent tracking-[0.25em] block mb-2 uppercase">Inventory Catalogue</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight uppercase">Featured Products</h3>
            </div>
            
            <button
              onClick={() => navigateTo('catalog')}
              className="px-6 py-3.5 bg-secondary hover:bg-primary hover:text-white text-primary rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5"
            >
              <span>Browse Products</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => navigateTo('product-detail', { id: p.id })}
                className="bg-white rounded-3xl p-5 border border-gray-150 hover:border-accent/20 hover:shadow-premium group transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative flex items-center justify-center h-52 rounded-2xl bg-secondary/20 mb-5 overflow-hidden border border-gray-50">
                  <img src={p.image} alt={p.name} className="max-h-[140px] object-contain group-hover:scale-103 duration-500 transition-transform mix-blend-multiply" />
                  <div className="absolute top-3 left-3 bg-primary text-white text-[8px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md">
                    MOQ: {p.moq}
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-accent uppercase tracking-widest block mb-1">{p.brand}</span>
                  <h4 className="font-extrabold text-sm text-primary group-hover:text-accent transition-colors leading-tight mb-2 line-clamp-1">{p.name}</h4>
                  <p className="text-xs text-gray-400 font-semibold mb-4">Packaging: {p.packagingDetails.split(',')[0]}</p>
                  
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase leading-none">Starting Rate</span>
                      <span className="text-xs font-bold text-primary font-mono">₹{p.priceTiers[p.priceTiers.length - 1].price}</span>
                    </div>
                    
                    <span className="p-2.5 bg-secondary text-primary group-hover:bg-accent group-hover:text-white rounded-xl transition-all duration-300 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
                      <span>View Details</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Warehouse Preview (Live transit lines) */}
      <section className="py-32 bg-secondary/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-[10px] font-mono font-extrabold text-accent tracking-[0.25em] block mb-2 uppercase">Indore Central Depot</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight uppercase">Pan India Sourcing Logistics</h3>
          </div>
          <InteractiveMap />
        </div>
      </section>

      {/* 8. Testimonials (Editorial quotes) */}
      <section className="py-32 bg-white relative text-left">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-xl mb-16">
            <span className="text-[10px] font-mono font-extrabold text-accent tracking-[0.25em] block mb-2 uppercase">Partner Feedback</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight uppercase">B2B Client Reviews</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.slice(0, 6).map((t, idx) => (
              <div 
                key={idx} 
                className="bg-[#FAFAFA] rounded-3xl p-8 border border-gray-100 flex flex-col justify-between"
              >
                <div className="flex text-amber-400 text-sm mb-4">★★★★★</div>
                <p className="text-sm text-gray-500 leading-relaxed italic mb-8 font-medium">"{t.content}"</p>
                <div className="border-t border-gray-150 pt-4 flex flex-col">
                  <span className="font-bold text-sm text-primary">{t.name}</span>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider mt-0.5">{t.role}</span>
                  <span className="text-[10px] text-gray-400 font-semibold">{t.company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Sourcing Insights (Latest Blogs Preview) */}
      <section className="py-32 bg-secondary/30 relative text-left">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-[10px] font-mono font-extrabold text-accent tracking-[0.25em] block mb-2 uppercase">Knowledge Hub</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight uppercase">Latest Sourcing Guides</h3>
            </div>
            
            <button
              onClick={() => navigateTo('blog')}
              className="px-6 py-3.5 bg-secondary hover:bg-primary hover:text-white text-primary rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5"
            >
              <span>Explore Blogs</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredBlogs.map((blog) => (
              <div 
                key={blog.id}
                onClick={() => navigateTo('blog-detail', { slug: blog.slug })}
                className="bg-white rounded-3xl p-6 border border-gray-150 flex flex-col sm:flex-row gap-6 hover:shadow-premium hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <img src={blog.image} alt={blog.title} className="w-full sm:w-40 h-40 object-cover rounded-2xl flex-shrink-0 shadow-sm" />
                <div className="flex flex-col justify-between text-left">
                  <div>
                    <span className="text-[9px] font-bold text-accent uppercase tracking-widest block mb-1">{blog.category}</span>
                    <h4 className="font-extrabold text-base text-primary leading-snug line-clamp-2">{blog.title}</h4>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2 font-medium">{blog.summary}</p>
                  </div>
                  <span className="text-xs font-bold text-accent inline-flex items-center gap-1 mt-4">
                    Read Article <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Bulk Sourcing CTA Banner */}
      <section className="py-32 bg-concrete text-white relative">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center relative z-10">
          <span className="text-[10px] font-extrabold text-accent uppercase tracking-[0.25em] block mb-3">Get Sourcing Rates</span>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4 uppercase">Looking for Bulk Purchase?</h2>
          <p className="text-sm text-gray-400 max-w-lg mb-10 leading-relaxed font-semibold">
            Get wholesale pricing directly from Bindal International. Fill out our bulk enquiry sheet or contact our Indore sales desk immediately.
          </p>

          <div className="flex flex-wrap justify-center gap-4 w-full sm:w-auto">
            <button 
              onClick={() => navigateTo('enquiry')}
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-white hover:text-primary text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 shadow-premium flex items-center justify-center gap-2 hover:shadow-glow hover:-translate-y-0.5 cursor-pointer"
            >
              <Inbox size={14} />
              <span>Request Quote</span>
            </button>
            
            <a 
              href="https://wa.me/919399659779?text=Hello%20Bindal%20International,%20we%20want%20to%20place%20a%20bulk%20enquiry%20sourcing%20request."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white hover:text-primary text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5"
            >
              <Send size={14} />
              <span>WhatsApp Now</span>
            </a>

            <a 
              href="tel:+919399659779"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white hover:text-primary text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5"
            >
              <Phone size={14} />
              <span>Call +91 9399659779</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
