import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { allProducts, categories } from '../data/products';

const Category = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const category = categories.find(c => c.id === id);
  const categoryProducts = allProducts.filter(p => p.category === category?.name);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!category) {
    return (
      <div className="min-h-screen pt-28 md:pt-32 pb-20 flex flex-col items-center justify-center bg-slate-50">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Category Not Found</h1>
        <p className="text-slate-600 mb-8">The category you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/products')} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors">
          View All Products
        </button>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${category.name} Equipment - Sri Vidya Enterprises`} 
        description={category.description}
      />
      <div className="pt-28 md:pt-32 pb-20 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4">
          <Link to="/products" className="inline-flex items-center space-x-2 text-slate-500 hover:text-emerald-600 transition-colors mb-8">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to All Products</span>
          </Link>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">{category.name}</h1>
            <p className="text-xl text-slate-600">{category.description}</p>
          </motion.div>

          {/* Subcategories & Products */}
          {category.subcategories && category.subcategories.length > 0 ? (
            <div className="space-y-16">
              {category.subcategories.map(sub => {
                const subProducts = categoryProducts.filter(p => p.subcategory === sub.name);
                if (subProducts.length === 0) return null;
                
                return (
                  <div key={sub.id}>
                    <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">{sub.name}</h2>
                    <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                      <AnimatePresence>
                        {subProducts.map((product) => (
                          <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
                          >
                            <Link to={`/product/${product.id}`} className="flex flex-col flex-grow">
                              <div className="relative h-56 overflow-hidden bg-slate-100">
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  loading="lazy"
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-emerald-700 shadow-sm">
                                  {product.subcategory || product.category}
                                </div>
                              </div>
                              <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
                                <div className="mt-auto pt-4 flex justify-between items-center border-t border-slate-100">
                                  <span className="text-xl font-bold text-slate-900">{product.price}</span>
                                  <button className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                    <ArrowRight className="w-5 h-5" />
                                  </button>
                                </div>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatePresence>
                {categoryProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
                  >
                    <Link to={`/product/${product.id}`} className="flex flex-col flex-grow">
                      <div className="relative h-56 overflow-hidden bg-slate-100">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-emerald-700 shadow-sm">
                          {product.category}
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
                        <div className="mt-auto pt-4 flex justify-between items-center border-t border-slate-100">
                          <span className="text-xl font-bold text-slate-900">{product.price}</span>
                          <button className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {categoryProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Category;
