import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import brandAccentImage from '../assests/brand-accent.jpg';
import collectionImage from '../assests/collection-featured.jpg';
import tshirtImage from '../assests/tshirt-hero.png';

export default function ScrollStory() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center']
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const opacity3 = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  const y1 = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.6], [100, 0]);
  const y3 = useTransform(scrollYProgress, [0.6, 1], [100, 0]);

  const scale1 = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
  const scale2 = useTransform(scrollYProgress, [0.3, 0.6], [0.8, 1]);
  const scale3 = useTransform(scrollYProgress, [0.6, 1], [0.8, 1]);

  const rotate1 = useTransform(scrollYProgress, [0, 0.3], [-3, 0]);
  const rotate2 = useTransform(scrollYProgress, [0.3, 0.6], [3, 0]);
  const rotate3 = useTransform(scrollYProgress, [0.6, 1], [-2, 0]);

  const StoryCard = ({ opacity, y, scale, rotate, image, title, description }) => (
    <motion.div
      style={{ opacity, y, scale, rotate }}
      className="space-y-6 group"
    >
      {/* Premium Image with Effects */}
      <div className="relative h-64 bg-zinc-900 overflow-hidden">
        {/* Image Wrapper */}
        <motion.div className="relative w-full h-full">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          
          {/* Sophisticated Overlay System */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Premium Glass Effect Overlay */}
          <div className="absolute inset-0 backdrop-blur-[0px] group-hover:backdrop-blur-[2px] transition-all duration-500" />
          
          {/* Glowing Accent on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-40" />
          
          {/* Corner Light Effect */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </motion.div>

        {/* Floating Border Effect */}
        <motion.div 
          className="absolute inset-0 border border-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={{ borderColor: ['rgba(113, 113, 122, 0)', 'rgba(113, 113, 122, 0.5)', 'rgba(113, 113, 122, 0)'] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h3 className="text-2xl font-light text-zinc-50">{title}</h3>
        <p className="text-zinc-400">{description}</p>
      </motion.div>
    </motion.div>
  );

  return (
    <section ref={ref} className="bg-zinc-950 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-light text-zinc-50 mb-4">
            Our Philosophy
          </h2>
          <p className="text-zinc-400 max-w-2xl">
            Three pillars that define our brand and inspire every creation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Story 1 */}
          <StoryCard
            opacity={opacity1}
            y={y1}
            scale={scale1}
            rotate={rotate1}
            image={brandAccentImage}
            title="Craftsmanship"
            description="Each piece is hand-crafted by master artisans using time-honored techniques and premium materials."
          />

          {/* Story 2 */}
          <StoryCard
            opacity={opacity2}
            y={y2}
            scale={scale2}
            rotate={rotate2}
            image={collectionImage}
            title="Innovation"
            description="Contemporary design meets traditional craftsmanship to create pieces that stand the test of time."
          />

          {/* Story 3 */}
          <StoryCard
            opacity={opacity3}
            y={y3}
            scale={scale3}
            rotate={rotate3}
            image={tshirtImage}
            title="Sustainability"
            description="Committed to ethical practices and environmental responsibility at every step of production."
          />
        </div>
      </div>
    </section>
  );
}
