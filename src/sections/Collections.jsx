import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import collectionImage from '../assests/collection-featured.jpg';

export default function Collections() {
  const collections = [
    {
      name: "Spring/Summer 2026",
      description: "A fresh take on minimalism with bold silhouettes and premium fabrics",
      image: collectionImage,
      color: "from-amber-500/10"
    },
    {
      name: "Essentials",
      description: "Timeless basics crafted from the finest materials for everyday luxury",
      image: "https://images.unsplash.com/photo-1556821552-5f0af4dc6d87?w=800&h=600&fit=crop",
      color: "from-blue-500/10"
    },
    {
      name: "Limited Edition",
      description: "Exclusive pieces that redefine luxury and exclusivity",
      image: "https://images.unsplash.com/photo-1544231876-e1c6d6c84b84?w=800&h=600&fit=crop",
      color: "from-rose-500/10"
    }
  ];

  return (
    <section className="bg-zinc-950 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-light text-zinc-50 mb-4">Collections</h2>
          <p className="text-zinc-400 max-w-2xl">
            Explore our carefully curated collections, each telling a unique story of design, craftsmanship, and vision.
          </p>
        </motion.div>

        <div className="space-y-12">
          {collections.map((collection, idx) => (
            <motion.div
              key={idx}
              className="group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link to="/shop" className="block">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
                  {/* Text - Alternating position */}
                  <div className={`${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <h3 className="text-3xl md:text-4xl font-light text-zinc-50 mb-4">
                      {collection.name}
                    </h3>
                    <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                      {collection.description}
                    </p>
                    <motion.div
                      className="inline-block"
                      whileHover={{ x: 8 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <span className="text-sm text-zinc-50 font-light tracking-widest">
                        EXPLORE COLLECTION →
                      </span>
                    </motion.div>
                  </div>

                  {/* Premium Image with High-End Effects */}
                  <div className={`relative h-[400px] overflow-hidden group/image ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    {/* Image Wrapper with Border */}
                    <div className="relative w-full h-full bg-black">
                      <motion.img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.8 }}
                      />
                      
                      {/* Sophisticated Multi-Layer Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20 opacity-60 group-hover/image:opacity-30 transition-opacity duration-600" />
                      
                      {/* Glass Effect with Blur */}
                      <div className="absolute inset-0 backdrop-blur-[0px] group-hover/image:backdrop-blur-[1px] transition-all duration-500" />
                      
                      {/* Radial Light Effect */}
                      <div className="absolute inset-0 opacity-0 group-hover/image:opacity-100 transition-opacity duration-700" style={{
                        background: 'radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)'
                      }} />
                      
                      {/* Elegant Border */}
                      <div className="absolute inset-0 border border-zinc-800 group-hover/image:border-zinc-600 transition-colors duration-500" />
                      
                      {/* Corner Highlights */}
                      <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-zinc-700 opacity-0 group-hover/image:opacity-60 transition-opacity duration-500" />
                      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-zinc-700 opacity-0 group-hover/image:opacity-60 transition-opacity duration-500" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
