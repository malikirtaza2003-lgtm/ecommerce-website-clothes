import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-sm font-light tracking-[0.2em] text-zinc-50 mb-4">
              FASHION CIRCLE
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Premium contemporary fashion for the discerning individual.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-light tracking-[0.2em] text-zinc-50 mb-4 uppercase">Shop</h4>
            <div className="space-y-3">
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/shop" className="block text-xs text-zinc-500 hover:text-amber-400 transition duration-300 font-light">
                  All Products
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/shop" className="block text-xs text-zinc-500 hover:text-amber-400 transition duration-300 font-light">
                  New Arrivals
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/shop" className="block text-xs text-zinc-500 hover:text-amber-400 transition duration-300 font-light">
                  Bestsellers
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-light tracking-[0.2em] text-zinc-50 mb-4 uppercase">Company</h4>
            <div className="space-y-3">
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/about" className="block text-xs text-zinc-500 hover:text-amber-400 transition duration-300 font-light">
                  About Us
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/contact" className="block text-xs text-zinc-500 hover:text-amber-400 transition duration-300 font-light">
                  Contact
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <a href="mailto:info@fashioncircle.com" className="block text-xs text-zinc-500 hover:text-amber-400 transition duration-300 font-light">
                  Email Support
                </a>
              </motion.div>
            </div>
          </div>

          {/* Social & Support */}
          <div>
            <h4 className="text-xs font-light tracking-[0.2em] text-zinc-50 mb-4 uppercase">Connect</h4>
            <div className="space-y-3">
              <motion.div whileHover={{ x: 5 }}>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="block text-xs text-zinc-500 hover:text-pink-400 transition duration-300 font-light">
                  Instagram →
                </a>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="block text-xs text-zinc-500 hover:text-blue-400 transition duration-300 font-light">
                  Twitter →
                </a>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="block text-xs text-zinc-500 hover:text-blue-300 transition duration-300 font-light">
                  LinkedIn →
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-zinc-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
          <p>&copy; 2026 Fashion Circle. Elevating Style Globally.</p>
          <div className="flex gap-8">
            <motion.a 
              href="#privacy" 
              className="hover:text-amber-400 transition font-light"
              whileHover={{ x: 3 }}
            >
              Privacy Policy
            </motion.a>
            <motion.a 
              href="#terms" 
              className="hover:text-amber-400 transition font-light"
              whileHover={{ x: 3 }}
            >
              Terms of Service
            </motion.a>
            <motion.a 
              href="#shipping" 
              className="hover:text-amber-400 transition font-light"
              whileHover={{ x: 3 }}
            >
              Shipping Info
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
