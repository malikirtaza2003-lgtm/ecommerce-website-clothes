import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import collectionImage from '../assests/collection-featured.jpg';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const blur = useTransform(scrollYProgress, [0, 0.3], [0, 8]);

  return (
    <div
      ref={ref}
      className="relative h-[120vh] overflow-hidden bg-zinc-950"
    >
      {/* Background Image with Parallax & Blur Effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${collectionImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          scale,
          filter: blur.get ? `blur(${blur.get()}px)` : 'blur(0px)'
        }}
      >
        {/* Premium Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60" />
        {/* Subtle Vignette Effect */}
        <div className="absolute inset-0 shadow-2xl inset-shadow-lg" style={{
          boxShadow: 'inset 0 0 120px rgba(0,0,0,0.8), inset 0 0 60px rgba(0,0,0,0.4)'
        }} />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative h-full flex flex-col items-center justify-center px-6 text-center"
        style={{ opacity, y }}
      >
        {/* Headline */}
        <motion.h1
          className="text-6xl md:text-8xl font-light tracking-tight text-zinc-50 mb-6 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Elevate Your Style
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Premium contemporary fashion crafted for the discerning individual
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            to="/shop"
            className="px-12 py-4 border border-zinc-50 text-zinc-50 hover:bg-zinc-50 hover:text-zinc-950 transition-all duration-500 text-sm font-light tracking-widest"
          >
            EXPLORE COLLECTION
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg className="w-6 h-6 text-zinc-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </div>
  );
}
