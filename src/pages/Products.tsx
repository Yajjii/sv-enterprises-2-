import React from 'react';
import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { ArrowRight, FlaskConical, Microscope, Zap, MonitorPlay } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productCategoriesData } from '../data/productCategories';

const categoryIcons: Record<string, React.ElementType> = {
  'chemistry-lab': FlaskConical,
  'biology-lab': Microscope,
  'physics-lab': Zap,
  'stem-lab': MonitorPlay,
};

const Products = () => {
  const categories = Object.values(productCategoriesData);

  return (
    <>
      <SEO 
        title="Products Catalog - Sri Vidya Enterprises" 
        description="Browse our complete catalog of educational equipment, laboratory supplies, and STEM furniture."
      />
      <div className="pt-28 md:pt-32 pb-20 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">Our Product <span className="text-emerald-600">Categories</span></h1>
            <p className="text-xl text-slate-600">Discover high-quality educational equipment designed to enhance learning experiences across all science and innovation labs.</p>
          </motion.div>

          {/* Category Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {categories.map((category, index) => {
              const Icon = categoryIcons[category.id] || FlaskConical;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link 
                    to={`/products/${category.id}`}
                    className="group block h-full bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-110"></div>
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-700 transition-colors">
                        {category.name}
                      </h3>
                      
                      <p className="text-slate-600 mb-8 flex-grow">
                        {category.heroDescription.split('.')[0]}.
                      </p>
                      
                      <div className="flex items-center text-emerald-600 font-semibold mt-auto">
                        <span>Explore Category</span>
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
