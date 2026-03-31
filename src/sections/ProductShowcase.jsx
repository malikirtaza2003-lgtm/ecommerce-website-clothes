import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import tshirtImage from '../assests/tshirt-hero.png';

export default function ProductShowcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

  return (
    <section ref={ref} className="bg-zinc-950 py-32 px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-amber-500 to-transparent rounded-full blur-[120px]"
          animate={{
            x: [0, 40, 0],
            y: [0, -40, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-yellow-500 to-transparent rounded-full blur-[120px]"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          style={{ opacity }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-5xl md:text-7xl font-light text-zinc-50 mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Featured Piece
          </motion.h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Experience our latest premium collection with cutting-edge design and sustainable luxury
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Product Image - Ultra Premium Effects */}
          <motion.div
            style={{ opacity, scale, y }}
            className="relative group"
          >
            {/* Main Image Container with Premium Frame */}
            <div className="relative">
              {/* Outer Glow Layer */}
              <div className="absolute -inset-6 bg-gradient-to-br from-amber-500/20 via-transparent to-yellow-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />
              
              {/* Image Frame */}
              <div className="relative bg-gradient-to-br from-zinc-900 to-black p-8 overflow-hidden rounded-lg">
                {/* Product Image with Advanced Effects */}
                <motion.div
                  className="relative overflow-hidden rounded aspect-square"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.img
                    src={tshirtImage}
                    alt="Premium T-Shirt"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.8 }}
                  />

                  {/* Multiple Sophisticated Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-600" />
                  
                  {/* Subtle Texture Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay" />
                  
                  {/* Gloss Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-30 group-hover:opacity-50 transition-opacity duration-600" />
                  
                  {/* Premium Border with Animation */}
                  <motion.div
                    className="absolute inset-0 border-2 border-zinc-700 rounded"
                    animate={{
                      boxShadow: [
                        'inset 0 0 20px rgba(255,255,255,0)',
                        'inset 0 0 30px rgba(251,191,36,0.2)',
                        'inset 0 0 20px rgba(255,255,255,0)'
                      ]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>

                {/* Corner Accent Lights */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              className="absolute -top-4 -right-4 bg-amber-500 text-black px-6 py-3 rounded-full font-light tracking-widest text-sm"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              NEW ARRIVAL
            </motion.div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Product Category */}
            <div>
              <p className="text-xs text-amber-400 tracking-widest uppercase font-light mb-3">
                Premium Collection 2026
              </p>
              <h3 className="text-4xl md:text-5xl font-light text-zinc-50 mb-4">
                Essential Luxury Tee
              </h3>
            </div>

            {/* Product Description */}
            <div className="space-y-4 text-zinc-300">
              <p>
                Crafted from the finest organic cotton, this essential t-shirt represents the pinnacle of minimalist luxury. Every stitch is a testament to our commitment to quality and sustainability.
              </p>
              <p>
                Designed with perfect proportions that flatter every silhouette, this piece transcends seasonal trends and becomes an investment in timeless style.
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-zinc-800">
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-2">Material</p>
                <p className="text-zinc-50">100% Organic Cotton</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-2">Sizes</p>
                <p className="text-zinc-50">XS - XXL</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-2">Care</p>
                <p className="text-zinc-50">Machine Wash Cold</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-2">Origin</p>
                <p className="text-zinc-50">Ethically Produced</p>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="space-y-6 pt-8 border-t border-zinc-800">
              <div>
                <p className="text-zinc-500 text-sm">Starting at</p>
                <p className="text-4xl text-zinc-50 font-light">$89</p>
              </div>
              
              {/* Premium Button with Effects */}
              <motion.button
                className="w-full bg-amber-500 text-black py-4 px-8 font-light tracking-widest text-sm group/btn relative overflow-hidden rounded-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.span
                  className="relative z-10"
                  initial={{ opacity: 1 }}
                  whileHover={{ opacity: 0.8 }}
                >
                  ADD TO COLLECTION
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                  style={{ zIndex: 0 }}
                />
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="flex gap-4 text-xs text-zinc-400">
              <span className="flex items-center gap-2">
                ✓ Free Shipping Worldwide
              </span>
              <span className="flex items-center gap-2">
                ✓ 30 Day Returns
              </span>
            </div>
          </motion.div>
        </div>

        {/* Additional Features Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { title: 'Sustainable', desc: 'Made with 100% organic materials' },
            { title: 'Premium Quality', desc: 'Hand-crafted with meticulous attention' },
            { title: 'Global Guarantee', desc: 'Quality promise honored worldwide' }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              className="bg-gradient-to-br from-zinc-900/50 to-black/50 border border-zinc-800 p-8 rounded-lg text-center"
              whileHover={{ borderColor: 'rgba(251, 191, 36, 0.5)', scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-lg font-light text-zinc-50 mb-2">{feature.title}</h4>
              <p className="text-sm text-zinc-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
