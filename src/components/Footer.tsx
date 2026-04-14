import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { categories } from '../data/products';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 relative border-t border-slate-800">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group w-fit">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">SV</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white">Sri Vidya Enterprises</h3>
              </div>
            </Link>
            
            <p className="text-slate-400 leading-relaxed text-sm">
              Your trusted partner for quality educational equipment serving Telangana's institutions for over 10 years.
            </p>
            
            <div className="space-y-2 text-sm bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
              <p className="text-slate-300">
                <span className="font-semibold text-white">GSTIN:</span> 36CKEPB1126L1ZG
              </p>
              <p className="text-slate-300">
                <span className="font-semibold text-white">Owner:</span> Billa Padma
              </p>
              <p className="text-emerald-400 font-medium text-xs uppercase tracking-wider mt-2">Government Registered • Udyam Certified</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center group text-sm"
                  >
                    <span className="w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-lg font-display font-bold text-white mb-6">Our Products</h4>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to={`/category/${category.id}`} className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center group text-sm">
                    <span className="w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-4 mr-0 group-hover:mr-2"></span>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display font-bold text-white mb-6">Contact Us</h4>
            <div className="space-y-4 text-sm">
              <a
                href="tel:+918019428511"
                className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300 group"
              >
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+91 80194 28511</span>
              </a>
              
              <a
                href="mailto:info@srividyaenterprises.com"
                className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300 group"
              >
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span>info@srividyaenterprises.com</span>
              </a>
              
              <div className="flex items-start space-x-3 text-slate-400">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center mt-1 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="leading-relaxed">
                  <p>Kamareddy, Telangana</p>
                  <p>Hyderabad, Telangana</p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-8">
              <div className="flex space-x-3">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-slate-950/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-slate-500 text-sm">
                © {new Date().getFullYear()} Sri Vidya Enterprises. All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-slate-500 hover:text-emerald-400 text-sm transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/" className="text-slate-500 hover:text-emerald-400 text-sm transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-24 right-6 w-12 h-12 bg-slate-900 text-white rounded-full shadow-xl hover:bg-emerald-500 transition-all duration-300 hover:-translate-y-1 z-40 flex items-center justify-center border border-slate-700"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
};

export default Footer;