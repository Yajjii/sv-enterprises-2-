import React, { useEffect, useState } from 'react';
import { Award, Shield, Users, Star, Building, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustIndicators = () => {
  const [counters, setCounters] = useState({ schools: 0, colleges: 0, years: 0, categories: 0 });

  useEffect(() => {
    const animateCounters = () => {
      const duration = 2000;
      const steps = 60;
      const targets = { schools: 100, colleges: 40, years: 10, categories: 50 };
      
      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setCounters({
          schools: Math.floor(targets.schools * progress),
          colleges: Math.floor(targets.colleges * progress),
          years: Math.floor(targets.years * progress),
          categories: Math.floor(targets.categories * progress)
        });
        
        if (step >= steps) {
          clearInterval(timer);
          setCounters(targets);
        }
      }, duration / steps);
    };

    animateCounters();
  }, []);

  const stats = [
    {
      icon: Building,
      count: counters.schools,
      suffix: '+',
      label: 'Schools Served',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: GraduationCap,
      count: counters.colleges,
      suffix: '+',
      label: 'Colleges Served',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      icon: Star,
      count: counters.years,
      suffix: '+',
      label: 'Years Experience',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Users,
      count: counters.categories,
      suffix: '+',
      label: 'Product Categories',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const badges = [
    {
      icon: Shield,
      title: 'Government Registered',
      description: 'Udyam Certificate Holder',
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'ISO Standards Compliant',
    },
    {
      icon: Users,
      title: 'Trusted Partner',
      description: 'Educational Institutions',
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Trusted by Educational <br className="hidden md:block" /> Institutions Across <span className="text-emerald-600">Telangana</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            With over a decade of experience, we've built lasting relationships with schools and colleges throughout the region.
          </p>
        </motion.div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mb-24">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className={`text-4xl lg:text-5xl font-bold text-slate-900 mb-2 tracking-tight`}>
                  {stat.count}{stat.suffix}
                </div>
                <div className="text-base font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Badges */}
        <div className="grid md:grid-cols-3 gap-8">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (index * 0.1) }}
                className="flex items-start space-x-5 p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-50">
                  <Icon className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">{badge.title}</h3>
                  <p className="text-slate-600 text-base leading-relaxed">{badge.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;