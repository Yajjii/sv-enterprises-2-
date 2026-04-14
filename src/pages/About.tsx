import React, { useRef } from 'react';
import { SEO } from '../components/SEO';
import { motion } from 'framer-motion';
import { Award, Target, Users, History, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const About = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { clientWidth, scrollLeft } = scrollContainerRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEO 
        title="About Us - Sri Vidya Enterprises" 
        description="Learn about Sri Vidya Enterprises, our history, mission, and commitment to quality education in Telangana."
      />
      <div className="pt-28 md:pt-32 pb-20 bg-white overflow-hidden">
        {/* Hero Section */}
        <div className="container mx-auto px-4 relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 rounded-l-full blur-3xl -z-10 transform translate-x-1/2"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-medium text-sm mb-6 border border-emerald-100">
              <Award className="w-4 h-4" />
              <span>Government Registered Enterprise</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
              Empowering Education Through <span className="text-emerald-600">Quality Equipment</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              For over a decade, Sri Vidya Enterprises has been the backbone of practical education in Telangana, supplying top-tier laboratory, sports, and teaching equipment to hundreds of institutions.
            </p>
          </motion.div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-100 to-blue-50 rounded-3xl transform -rotate-3 -z-10"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/50">
                <img 
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80" 
                  alt="Students in laboratory" 
                  loading="lazy"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <History className="w-5 h-5 text-emerald-400" />
                    <span className="font-semibold">Established 2014</span>
                  </div>
                  <p className="text-slate-200 text-sm">A decade of excellence in educational supplies</p>
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -right-8 -bottom-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">140+</div>
                    <div className="text-sm text-slate-500 font-medium">Institutions Served</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Story</h2>
                <div className="w-20 h-1.5 bg-emerald-500 rounded-full mb-6"></div>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  Founded by <span className="font-semibold text-slate-900">Billa Padma</span>, Sri Vidya Enterprises started with a simple mission: to ensure every student in Telangana has access to proper scientific and educational tools. What began as a small supply operation in Kamareddy has now grown into a trusted state-wide enterprise.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed">
                  We believe that theoretical knowledge must be backed by practical experience. That's why we meticulously source, test, and deliver equipment that meets rigorous educational standards.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {[
                  'Government Registered',
                  'Udyam Certified',
                  'Quality Assured',
                  'Timely Delivery'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span className="font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Core Values */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">The principles that guide our business and our commitment to education.</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Target, title: 'Our Mission', desc: 'To bridge the gap between theoretical learning and practical application.' },
                { icon: Award, title: 'Quality First', desc: 'ISO compliant and government registered for your peace of mind.' },
                { icon: Users, title: 'Client Centric', desc: 'Dedicated support for schools, colleges, and educational trusts.' },
                { icon: History, title: '10+ Years', desc: 'A decade of proven reliability and consistent delivery.' },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-emerald-200 hover:bg-white hover:shadow-xl transition-all duration-300 group text-center"
                >
                  <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-emerald-600 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="mt-32 border-t border-slate-100 pt-24">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-medium text-sm mb-6 border border-emerald-100">
                <Award className="w-4 h-4" />
                <span>Trusted & Verified</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Udyam Registration Certificates</h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Sri Vidya Enterprises is a government-registered MSME. Our Udyam registration stands as a testament to our authenticity, reliability, and commitment to quality in the educational equipment sector.
              </p>
            </div>
            
            <div className="relative max-w-3xl mx-auto group">
              {/* Navigation Buttons (Desktop) */}
              <button 
                onClick={() => scroll('left')}
                className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg border border-slate-100 items-center justify-center text-slate-600 hover:text-emerald-600 hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button 
                onClick={() => scroll('right')}
                className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg border border-slate-100 items-center justify-center text-slate-600 hover:text-emerald-600 hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
                aria-label="Next certificate"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Swipeable Container */}
              <div 
                ref={scrollContainerRef}
                className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar bg-white rounded-3xl border border-slate-200 shadow-sm"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {[1, 2, 3].map((num) => (
                  <div key={num} className="w-full flex-shrink-0 snap-center p-4 md:p-8">
                    <div className="relative aspect-[1/1.4] w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                      <img 
                        src={`/certificates/udyam-${num}.jpg`}
                        alt={`Udyam Registration Certificate Page ${num}`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://placehold.co/800x1130/e2e8f0/64748b?text=Udyam+Certificate+Page+${num}`;
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Swipe Hint */}
              <div className="mt-6 flex justify-center items-center space-x-2 text-slate-500 text-sm md:hidden">
                <ChevronLeft className="w-4 h-4" />
                <span>Swipe to view more</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
            
            <div className="mt-12 text-center bg-slate-50 rounded-2xl p-6 border border-slate-100 max-w-3xl mx-auto">
              <p className="text-sm text-slate-600">
                <strong className="text-slate-900">Note:</strong> To update these certificate images, please upload your actual certificate files to the <code className="bg-slate-200 px-1.5 py-0.5 rounded text-slate-800">/public/certificates/</code> folder and name them <code className="bg-slate-200 px-1.5 py-0.5 rounded text-slate-800">udyam-1.jpg</code>, <code className="bg-slate-200 px-1.5 py-0.5 rounded text-slate-800">udyam-2.jpg</code>, and <code className="bg-slate-200 px-1.5 py-0.5 rounded text-slate-800">udyam-3.jpg</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
