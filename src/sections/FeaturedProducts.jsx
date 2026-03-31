import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const ProductCard = ({ product, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2], [50, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className="group"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden bg-zinc-900 aspect-[3/4]">
          {/* Image */}
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Info */}
        <div className="py-6">
          <p className="text-xs text-zinc-500 tracking-widest mb-2">{product.category}</p>
          <h3 className="text-lg text-zinc-50 mb-2 font-light">{product.name}</h3>
          <p className="text-sm text-zinc-400">${product.price}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default function FeaturedProducts() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end center']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={ref} className="bg-zinc-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          style={{ opacity }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-zinc-50 mb-4">
            New Arrivals
          </h2>
          <p className="text-zinc-400 max-w-2xl">
            Discover our latest curated collection of premium contemporary fashion pieces
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 6).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Link
            to="/shop"
            className="inline-block px-10 py-3 border border-zinc-50 text-zinc-50 hover:bg-zinc-50 hover:text-zinc-950 transition-all duration-500 text-sm font-light tracking-widest"
          >
            VIEW ALL PRODUCTS
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
