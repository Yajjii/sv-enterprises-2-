import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Shield, Truck, CheckCircle } from 'lucide-react';
import { allProducts } from '../data/products';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = allProducts.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen pt-28 md:pt-32 pb-20 flex flex-col items-center justify-center bg-slate-50">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Product Not Found</h1>
        <p className="text-slate-600 mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <button onClick={() => navigate('/products')} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${product.name} - Sri Vidya Enterprises`} 
        description={product.description}
      />
      <div className="pt-28 md:pt-32 pb-20 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4">
          <Link to="/products" className="inline-flex items-center space-x-2 text-slate-500 hover:text-emerald-600 transition-colors mb-8">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Products</span>
          </Link>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Product Image */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative h-[400px] md:h-full min-h-[500px] bg-slate-100"
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold text-emerald-700 shadow-sm">
                  {product.subcategory || product.category}
                </div>
              </motion.div>

              {/* Product Info */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-8 md:p-12 lg:p-16 flex flex-col justify-center"
              >
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                  {product.name}
                </h1>
                
                <div className="text-3xl font-bold text-emerald-600 mb-6">
                  {product.price}
                </div>
                
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="space-y-4 mb-10">
                  <div className="flex items-center space-x-3 text-slate-700">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span>In stock and ready to ship</span>
                  </div>
                  <div className="flex items-center space-x-3 text-slate-700">
                    <Shield className="w-5 h-5 text-emerald-500" />
                    <span>1 Year Manufacturer Warranty</span>
                  </div>
                  <div className="flex items-center space-x-3 text-slate-700">
                    <Truck className="w-5 h-5 text-emerald-500" />
                    <span>Free delivery across Telangana</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={`https://wa.me/918019428511?text=I'm interested in the ${product.name} (${product.price})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/40 hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Order via WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
