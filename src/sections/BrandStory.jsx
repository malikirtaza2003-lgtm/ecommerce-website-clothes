import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import brandAccentImage from '../assests/brand-accent.jpg';

export default function BrandStory() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.4], [60, 0]);
  
  const imageOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  const imageScale = useTransform(scrollYProgress, [0.2, 0.6], [0.9, 1]);
  const imageRotate = useTransform(scrollYProgress, [0.2, 0.6], [-2, 0]);

  return (
    <section ref={ref} className="bg-zinc-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div style={{ opacity, y }}>
            <h2 className="text-5xl md:text-6xl font-light text-zinc-50 mb-8">
              Crafted for Those Who Know
            </h2>
            <div className="space-y-6 text-zinc-400">
              <p>
                Fashion Circle represents a philosophy: that true luxury lies in simplicity, 
                quality, and timeless design. Each piece is meticulously crafted from premium 
                materials sourced from leading suppliers worldwide.
              </p>
              <p>
                Our designs transcend seasonal trends, offering an investment in pieces that 
                will endure both time and changing fashions. We believe in sustainable luxury 
                that respects both the wearer and the world.
              </p>
              <p>
                Every collection tells a story of dedication to craft, attention to detail, 
                and an unwavering commitment to excellence.
              </p>
            </div>
          </motion.div>

          {/* Premium Image with High-End Effects */}
          <motion.div
            style={{ opacity: imageOpacity, scale: imageScale, rotate: imageRotate }}
            className="relative h-[500px] overflow-hidden group"
          >
            {/* Image Container with Frame Effect */}
            <div className="relative w-full h-full bg-black">
              <motion.img
                src={brandAccentImage}
                alt="Brand Story"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.8 }}
              />
              
              {/* Multiple Gradient Overlays for Premium Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-20" />
              
              {/* Glowing Border Effect */}
              <div className="absolute inset-0 border border-zinc-800 group-hover:border-zinc-600 transition-colors duration-500" />
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-zinc-600 opacity-50" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-zinc-600 opacity-50" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
