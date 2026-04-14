import React, { useState, useRef } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CheckCircle2, Send, ChevronRight, Home } from 'lucide-react';
import { productCategoriesData } from '../data/productCategories';

const ProductCategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const categoryData = id ? productCategoriesData[id as keyof typeof productCategoriesData] : null;

  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    institute: '',
    city: '',
    phone: '',
    category: categoryData?.name || '',
    requirements: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!categoryData) {
    return <Navigate to="/products" replace />;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const scrollToForm = (productName?: string) => {
    if (productName) {
      setFormData(prev => ({ 
        ...prev, 
        requirements: `I am interested in the ${productName}. Please provide a quote and more details.` 
      }));
    }
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        institute: '',
        city: '',
        phone: '',
        category: categoryData.name,
        requirements: ''
      });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  interface Product {
    id: string;
    name: string;
    description: string;
    features: string[];
    image: string;
  }

  const ProductCard = ({ product }: { product: Product }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:border-emerald-100 transition-all duration-300 flex flex-col group"
    >
      <div className="h-56 overflow-hidden bg-slate-100 relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
        <p className="text-slate-600 text-sm mb-6 line-clamp-2">{product.description}</p>
        <ul className="space-y-3 mb-8">
          {product.features.map((feature: string, index: number) => (
            <li key={index} className="flex items-start text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
              <span className="leading-tight">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-4 border-t border-slate-100">
          <button 
            onClick={() => scrollToForm(product.name)}
            className="w-full bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
          >
            <span>Request Quote</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>{categoryData.name} | Sri Vidya Enterprises</title>
        <meta name="description" content={categoryData.heroDescription} />
      </Helmet>

      {/* Breadcrumbs */}
      <div className="bg-slate-900 border-b border-slate-800 text-slate-400 py-3 pt-28 md:pt-32">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="hover:text-white transition-colors flex items-center">
              <Home className="w-4 h-4 mr-1" /> Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-emerald-400 font-medium">{categoryData.name}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-400 via-slate-900 to-slate-900"></div>
        <div className="absolute -left-40 -top-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-medium text-sm mb-6"
            >
              {categoryData.name}
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight"
            >
              {categoryData.heroTitle}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10"
            >
              {categoryData.heroDescription}
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onClick={() => scrollToForm()}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-emerald-500/25 hover:-translate-y-1"
            >
              Enquire Now
            </motion.button>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      {categoryData.popularProducts && categoryData.popularProducts.length > 0 && (
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Popular Products</h2>
              <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryData.popularProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Starter Kits / Bundles */}
      {categoryData.starterKits && categoryData.starterKits.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Starter Kits & Bundles</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">Perfect for new lab setups or comprehensive upgrades.</p>
              <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full mt-6"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {categoryData.starterKits.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Advanced / Premium Equipment */}
      {categoryData.premiumEquipment && categoryData.premiumEquipment.length > 0 && (
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Advanced & Premium Equipment</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">High-precision instruments for junior colleges and advanced curriculum.</p>
              <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full mt-6"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {categoryData.premiumEquipment.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry Form */}
      <section ref={formRef} className="py-24 bg-white relative">
        <div className="absolute inset-0 bg-slate-900/5 skew-y-3 transform origin-top-left -z-10"></div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-bl-full -mr-10 -mt-10 -z-10"></div>
            
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Request a Quote</h2>
              <p className="text-slate-600 text-lg">Interested in our {categoryData.name}? Fill out the form below and our team will get back to you with a customized proposal.</p>
            </div>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-8 rounded-2xl text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Enquiry Sent Successfully!</h3>
                <p className="text-lg">Thank you for your interest. Our team will contact you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Contact Person Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="institute" className="block text-sm font-semibold text-slate-700 mb-2">School / Institute Name *</label>
                    <input
                      type="text"
                      id="institute"
                      name="institute"
                      required
                      value={formData.institute}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900"
                      placeholder="ABC Public School"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="city" className="block text-sm font-semibold text-slate-700 mb-2">City *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900"
                      placeholder="Mumbai"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-semibold text-slate-700 mb-2">Category Selected</label>
                  <input
                    type="text"
                    id="category"
                    name="category"
                    readOnly
                    value={formData.category}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 outline-none cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="requirements" className="block text-sm font-semibold text-slate-700 mb-2">Requirement Details *</label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    required
                    rows={5}
                    value={formData.requirements}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 resize-none"
                    placeholder="Please describe your requirements, quantities, or any specific equipment you are looking for..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-emerald-600/25"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Submit Enquiry</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductCategoryPage;
