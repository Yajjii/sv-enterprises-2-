import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      position: 'Principal',
      institution: 'Government High School, Kamareddy',
      rating: 5,
      text: 'Sri Vidya Enterprises has been our trusted partner for over 5 years. Their complete lab kits have transformed our science education, and students now have hands-on experience with every experiment mentioned in their textbooks.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: 2,
      name: 'Prof. Sunitha Reddy',
      position: 'Head of Department',
      institution: 'ABC Degree College, Hyderabad',
      rating: 5,
      text: 'The quality of equipment and personalized service from Sri Vidya Enterprises is exceptional. They understand our specific needs and always deliver on time. Highly recommended for educational institutions.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: 3,
      name: 'Mr. Venkat Rao',
      position: 'Science Teacher',
      institution: 'St. Mary\'s High School, Nizamabad',
      rating: 5,
      text: 'Working with Sri Vidya Enterprises has made teaching so much more effective. The teaching aids and lab equipment are of excellent quality, and their support team is always ready to help.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: 4,
      name: 'Dr. Lakshmi Devi',
      position: 'Vice Principal',
      institution: 'Telangana Model School, Warangal',
      rating: 5,
      text: 'Sri Vidya Enterprises provides comprehensive solutions for all our educational needs. From lab equipment to sports materials, everything is of top quality and reasonably priced.',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-amber-400 fill-current' : 'text-slate-200'
        }`}
      />
    ));
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-emerald-100/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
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
            What Our <span className="text-emerald-600">Clients Say</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Hear from educators and administrators who have transformed their institutions with our quality equipment and services.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden px-4 py-8">
            <motion.div 
              className="flex"
              animate={{ x: `-${currentTestimonial * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-white rounded-[2.5rem] p-10 md:p-16 text-center shadow-xl shadow-slate-200/50 border border-slate-100 relative">
                    {/* Quote Icon */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center transform rotate-12 shadow-lg shadow-emerald-600/20">
                      <Quote className="w-8 h-8 text-white transform -rotate-12" />
                    </div>

                    {/* Stars */}
                    <div className="flex justify-center space-x-1 mb-8 mt-4">
                      {renderStars(testimonial.rating)}
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="text-2xl md:text-3xl text-slate-800 leading-relaxed mb-12 font-medium tracking-tight">
                      "{testimonial.text}"
                    </blockquote>

                    {/* Client Info */}
                    <div className="flex flex-col items-center justify-center space-y-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full object-cover border-4 border-emerald-50 shadow-md"
                      />
                      <div>
                        <h4 className="text-xl font-bold text-slate-900">{testimonial.name}</h4>
                        <p className="text-emerald-600 font-semibold text-base mt-1">{testimonial.position}</p>
                        <p className="text-slate-500 text-sm mt-1">{testimonial.institution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 md:-left-8 top-1/2 transform -translate-y-1/2 bg-white text-slate-600 p-4 rounded-full shadow-xl border border-slate-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300 z-10 flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 md:-right-8 top-1/2 transform -translate-y-1/2 bg-white text-slate-600 p-4 rounded-full shadow-xl border border-slate-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300 z-10 flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-12 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index ? 'bg-emerald-600 w-10' : 'bg-slate-300 hover:bg-slate-400 w-3'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;