import { motion } from 'framer-motion';
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="bg-zinc-950 min-h-screen pt-24 flex items-center justify-center">
        <p className="text-zinc-400">Product not found</p>
      </div>
    );
  }

  const gallery = product.gallery || [product.image];

  return (
    <div className="bg-zinc-950 min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <motion.div
          className="mb-12 flex items-center gap-2 text-sm text-zinc-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Link to="/shop" className="hover:text-zinc-50 transition">Shop</Link>
          <span>/</span>
          <span>{product.name}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main Image */}
            <div className="relative overflow-hidden bg-zinc-900 aspect-[3/4] mb-4">
              <motion.img
                key={selectedImage}
                src={gallery[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Thumbnail Gallery */}
            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-20 overflow-hidden border transition-all ${
                      selectedImage === idx
                        ? 'border-zinc-50'
                        : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                    whileHover={{ opacity: 1 }}
                  >
                    <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-start"
          >
            {/* Category */}
            <p className="text-xs text-zinc-500 tracking-widest uppercase mb-4">
              {product.category}
            </p>

            {/* Title & Price */}
            <h1 className="text-4xl md:text-5xl font-light text-zinc-50 mb-6">
              {product.name}
            </h1>
            <p className="text-2xl text-zinc-400 mb-8">${product.price}</p>

            {/* Description */}
            <p className="text-zinc-400 leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-10">
              <label className="block text-sm text-zinc-200 mb-4 font-light">SIZE</label>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map(size => (
                  <motion.button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm font-light transition-all ${
                      selectedSize === size
                        ? 'bg-zinc-50 text-zinc-950 border border-zinc-50'
                        : 'border border-zinc-800 text-zinc-400 hover:border-zinc-50'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <button className="w-full px-8 py-4 bg-zinc-50 text-zinc-950 hover:bg-zinc-200 transition-colors text-sm font-light tracking-widest">
                ADD TO CART
              </button>
              <button className="w-full px-8 py-4 border border-zinc-800 text-zinc-400 hover:text-zinc-50 hover:border-zinc-50 transition-all text-sm font-light tracking-widest">
                ADD TO WISHLIST
              </button>
            </motion.div>

            {/* Details */}
            <div className="mt-12 border-t border-zinc-800 pt-8 space-y-6">
              <div>
                <h3 className="text-sm text-zinc-50 font-light mb-2">MATERIALS</h3>
                <p className="text-xs text-zinc-500">Premium blend of carefully selected natural fibers</p>
              </div>
              <div>
                <h3 className="text-sm text-zinc-50 font-light mb-2">CARE</h3>
                <p className="text-xs text-zinc-500">Hand wash cold, lay flat to dry. Consult care tag for details</p>
              </div>
              <div>
                <h3 className="text-sm text-zinc-50 font-light mb-2">SHIPPING</h3>
                <p className="text-xs text-zinc-500">Free shipping on orders over $200. Standard delivery: 5-7 business days</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-light text-zinc-50 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products
              .filter(p => p.id !== product.id)
              .slice(0, 3)
              .map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="group">
                  <div className="relative overflow-hidden bg-zinc-900 aspect-[3/4] mb-4">
                    <motion.img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                    />
                  </div>
                  <p className="text-xs text-zinc-500 mb-2">{p.category}</p>
                  <h3 className="text-sm text-zinc-50 mb-1">{p.name}</h3>
                  <p className="text-sm text-zinc-400">${p.price}</p>
                </Link>
              ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
