import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, ArrowRight, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { allProducts } from '../data/products';

const FeaturedProducts = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Get the first 6 products for featured
  const products = allProducts.slice(0, 6);

  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(products.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Featured <span className="text-emerald-600">Products</span>
            </h2>
            <p className="text-xl text-slate-600">
              Discover our most sought-after educational equipment trusted by institutions across Telangana.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-8 md:mt-0"
          >
            <Link 
              to="/products"
              className="inline-flex items-center space-x-2 text-emerald-600 font-bold text-lg hover:text-emerald-700 transition-colors group"
            >
              <span>View All Products</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Products Grid */}
          <div className="overflow-hidden px-2 py-4">
            <motion.div 
              className="flex"
              animate={{ x: `-${currentSlide * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0 px-2">
                  <div className="grid md:grid-cols-3 gap-8">
                    {products.slice(slideIndex * itemsPerSlide, slideIndex * itemsPerSlide + itemsPerSlide).map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                      >
                        {/* Image */}
                        <div className="relative h-64 overflow-hidden bg-slate-50">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Link 
                              to={`/product/${product.id}`}
                              className="bg-white text-slate-900 p-4 rounded-full transform scale-0 group-hover:scale-100 transition-all duration-300 hover:bg-emerald-600 hover:text-white shadow-xl"
                            >
                              <Eye className="w-6 h-6" />
                            </Link>
                          </div>
                          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
                            {product.subcategory || product.category}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 flex flex-col flex-grow">
                          <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300 line-clamp-1">
                            {product.name}
                          </h3>
                          <p className="text-slate-600 text-base leading-relaxed mb-6 flex-grow line-clamp-2">
                            {product.description}
                          </p>
                          
                          <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                            <span className="text-2xl font-bold text-slate-900">{product.price}</span>
                            <Link 
                              to={`/product/${product.id}`}
                              className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors duration-300"
                            >
                              <ShoppingCart className="w-5 h-5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute -left-4 md:-left-6 top-1/2 transform -translate-y-1/2 bg-white text-slate-600 p-4 rounded-full shadow-xl border border-slate-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300 z-10 hidden md:flex items-center justify-center"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute -right-4 md:-right-6 top-1/2 transform -translate-y-1/2 bg-white text-slate-600 p-4 rounded-full shadow-xl border border-slate-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300 z-10 hidden md:flex items-center justify-center"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-12 space-x-3">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'bg-emerald-600 w-10' : 'bg-slate-200 hover:bg-slate-300 w-3'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;