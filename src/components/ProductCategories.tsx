import React from 'react';
import { Microscope, Trophy, Gamepad2, ArrowRight, Armchair } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCategories = () => {
  const categories = [
    {
      icon: Microscope,
      title: 'Laboratory Equipment',
      description: 'Complete chemistry, physics, and biology lab setups with all necessary apparatus and chemicals.',
      image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      hoverColor: 'hover:bg-blue-600',
      link: '/category/laboratory-equipment'
    },
    {
      icon: Armchair,
      title: 'Furniture',
      description: 'High-quality, durable furniture for classrooms, libraries, and staffrooms.',
      image: 'https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      hoverColor: 'hover:bg-emerald-600',
      link: '/category/furniture'
    },
    {
      icon: Trophy,
      title: 'Sports Equipment – Indoor & Outdoor',
      description: 'Quality sports gear for indoor and outdoor activities, promoting physical fitness and teamwork.',
      image: 'https://images.pexels.com/photos/163444/sport-treadmill-tor-route-163444.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      hoverColor: 'hover:bg-orange-600',
      link: '/category/sports-equipment'
    },
    {
      icon: Gamepad2,
      title: "Kids' Activities",
      description: 'Educational toys, games, and activity kits designed to make learning fun and interactive.',
      image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      hoverColor: 'hover:bg-purple-600',
      link: '/category/kids-activities'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Complete Educational <span className="text-emerald-600">Solutions</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            From basic classroom supplies to advanced laboratory equipment, we provide everything your institution needs for quality education.
          </p>
        </motion.div>

        {/* Category Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="group bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <Link to={category.link} className="block h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex-grow flex flex-col relative">
                    <div className={`absolute -top-10 right-8 w-16 h-16 ${category.bgColor} rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                      <Icon className={`w-8 h-8 ${category.color}`} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-slate-900 mb-4 mt-4 group-hover:text-emerald-600 transition-colors duration-300">
                      {category.title}
                    </h3>
                    
                    <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                      {category.description}
                    </p>

                    {/* Button */}
                    <div className={`w-full bg-slate-50 text-slate-700 py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${category.hoverColor} group-hover:text-white flex items-center justify-between`}>
                      <span>Explore Products</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <Link 
            to="/products"
            className="inline-flex items-center justify-center space-x-3 bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all duration-300 shadow-xl shadow-emerald-600/20 hover:shadow-emerald-600/40 hover:-translate-y-1"
          >
            <span>View Complete Product Catalog</span>
            <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCategories;