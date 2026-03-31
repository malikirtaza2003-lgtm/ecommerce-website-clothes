import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import brandLogo from '../assests/brand-accent.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'HOME', href: '/' },
    { label: 'SHOP', href: '/shop' },
    { label: 'ABOUT', href: '/about' },
    { label: 'CONTACT', href: '/contact' }
  ];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/20 border-b border-zinc-800/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo with Image */}
          <Link 
            to="/" 
            className="group relative flex items-center gap-3"
          >
            {/* Logo Image */}
            <motion.img
              src={brandLogo}
              alt="Fashion Circle"
              className="h-12 w-12 rounded-lg object-cover border border-zinc-700 group-hover:border-zinc-500 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            />
            {/* Brand Text */}
            <div className="text-lg font-light tracking-[0.2em] text-zinc-50 cursor-pointer hidden sm:block">
              <p className="text-xs text-zinc-400 group-hover:text-amber-400 transition-colors duration-300">PREMIUM</p>
              <div className="leading-none">
                <span className="inline-block">FASHION</span>
              </div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                to={item.href}
                className="group relative text-xs text-zinc-400 hover:text-zinc-50 transition-colors duration-300 font-light tracking-widest"
              >
                {item.label}
                <motion.span
                  className="absolute bottom-0 left-0 h-px bg-zinc-50 w-0 group-hover:w-full transition-all duration-500"
                />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-8">
            <motion.button 
              className="text-zinc-400 hover:text-zinc-50 transition-colors duration-300 relative group"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m10 0a2 2 0 11-4 0 2 2 0 014 0m0 0a2 2 0 11-4 0 2 2 0 014 0" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-zinc-50 text-zinc-950 text-xs w-4 h-4 rounded-full flex items-center justify-center font-light">
                0
              </span>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-zinc-400 hover:text-zinc-50"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="fixed top-16 left-0 right-0 z-40 bg-zinc-950 border-b border-zinc-800/50 md:hidden overflow-hidden"
        initial={{ height: 0 }}
        animate={{ height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-6 py-8 space-y-6">
          {navItems.map((item, idx) => (
            <Link 
              key={idx}
              to={item.href} 
              className="block text-sm text-zinc-400 hover:text-zinc-50 transition-colors font-light tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </>
  );
}
