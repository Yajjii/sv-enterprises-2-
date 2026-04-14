import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, MessageCircle, ChevronDown, FlaskConical, Microscope, Zap, MonitorPlay } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { productNavItems } from '../data/productCategories';

const iconMap: Record<string, React.ElementType> = {
  FlaskConical,
  Microscope,
  Zap,
  MonitorPlay
};

interface DropdownItem {
  name: string;
  href: string;
  description?: string;
  icon?: string;
}

interface NavItemProps {
  item: {
    name: string;
    href: string;
    dropdown?: DropdownItem[];
  };
  location: {
    pathname: string;
  };
}

const NavItem = ({ item, location }: NavItemProps) => {
  const isActive = location.pathname === item.href || (item.dropdown && item.dropdown.some((d: DropdownItem) => location.pathname === d.href));
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className={item.dropdown ? "" : "relative"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={item.href}
        className={cn(
          "px-5 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center space-x-1",
          isActive ? "text-emerald-700 bg-emerald-50 shadow-sm shadow-emerald-100" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
        )}
      >
        <span>{item.name}</span>
        {item.dropdown && (
          <motion.div
            animate={{ rotate: isHovered ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4 opacity-70" />
          </motion.div>
        )}
      </Link>
      
      <AnimatePresence>
        {item.dropdown && isHovered && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95, x: "-50%" }}
            animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, y: 10, scale: 0.95, x: "-50%" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-1/2 mt-2 w-[600px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-6rem)] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-100 z-50"
          >
            <div className="p-6 grid grid-cols-2 gap-4">
              {item.dropdown.map((dropItem: DropdownItem, index: number) => {
                const Icon = dropItem.icon ? iconMap[dropItem.icon] : null;
                const isItemActive = location.pathname === dropItem.href;
                
                return (
                  <motion.div
                    key={dropItem.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={dropItem.href}
                      className={cn(
                        "flex items-start p-4 rounded-2xl transition-all duration-300 group",
                        isItemActive ? "bg-emerald-50" : "hover:bg-slate-50"
                      )}
                    >
                      {Icon && (
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mr-4 transition-colors",
                          isItemActive ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-600"
                        )}>
                          <Icon className="w-5 h-5" />
                        </div>
                      )}
                      <div>
                        <h4 className={cn(
                          "text-sm font-bold mb-1 transition-colors",
                          isItemActive ? "text-emerald-700" : "text-slate-900 group-hover:text-emerald-600"
                        )}>
                          {dropItem.name}
                        </h4>
                        {dropItem.description && (
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {dropItem.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-sm font-medium text-slate-600">Need help finding something?</span>
              <Link to="/contact" className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center">
                Contact our experts <ChevronDown className="w-4 h-4 ml-1 -rotate-90" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { 
      name: 'Products', 
      href: '/products',
      dropdown: productNavItems
    },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-0" : "bg-transparent py-2"
      )}>
        {/* GSTIN Bar */}
        <div className="bg-slate-900 text-slate-300 py-1.5 px-4 text-center text-xs font-medium tracking-wider">
          GSTIN: 36CKEPB1126L1ZG
        </div>
        
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all group-hover:-translate-y-0.5">
                <span className="text-white font-display font-bold text-xl tracking-tight">SV</span>
              </div>
              <div>
                <h1 className="text-xl font-display font-bold text-slate-900 leading-tight">Sri Vidya Enterprises</h1>
                <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">Quality Educational Equipment</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <NavItem key={item.name} item={item} location={location} />
              ))}
            </nav>

            {/* Contact Info */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="tel:+918019428511"
                className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-slate-800 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
                <span className="font-semibold text-sm">+91 80194 28511</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-xl"
            >
              <nav className="px-4 py-6 flex flex-col space-y-2">
                {navItems.map((item, index) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <motion.div 
                      key={item.name} 
                      className="flex flex-col space-y-1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      <Link
                        to={item.href}
                        className={cn(
                          "px-4 py-3 rounded-xl text-base font-medium transition-colors",
                          isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-50"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                      {item.dropdown && (
                        <div className="pl-8 flex flex-col space-y-1 border-l-2 border-slate-100 ml-6">
                          {item.dropdown.map((dropItem, dropIndex) => (
                            <motion.div
                              key={dropItem.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: (index * 0.1) + (dropIndex * 0.05) + 0.1, duration: 0.2 }}
                            >
                              <Link
                                to={dropItem.href}
                                className={cn(
                                  "block px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                                  location.pathname === dropItem.href ? "text-emerald-700 font-semibold" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                                )}
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {dropItem.name}
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
                <motion.div 
                  className="pt-4 mt-2 border-t border-slate-100"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.1, duration: 0.3 }}
                >
                  <a
                    href="tel:+918019428511"
                    className="flex items-center justify-center space-x-2 bg-slate-900 text-white px-4 py-3 rounded-xl w-full hover:bg-slate-800 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="font-medium">+91 80194 28511</span>
                  </a>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918019428511"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us
        </span>
      </a>
    </>
  );
};

export default Header;