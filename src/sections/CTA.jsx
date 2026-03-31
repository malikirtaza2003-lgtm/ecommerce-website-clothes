import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="bg-zinc-900 py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-5xl md:text-6xl font-light text-zinc-50 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Join Our Circle
        </motion.h2>

        <motion.p
          className="text-lg text-zinc-400 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Be the first to discover new collections, exclusive pieces, and special events
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-3 bg-zinc-800 text-zinc-50 placeholder-zinc-600 border border-zinc-700 focus:outline-none focus:border-zinc-50 transition"
          />
          <button className="px-12 py-3 bg-zinc-50 text-zinc-950 hover:bg-zinc-200 transition-colors font-light">
            SUBSCRIBE
          </button>
        </motion.div>

        <motion.p
          className="text-xs text-zinc-600 mt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
        >
          We respect your privacy. Unsubscribe at any time.
        </motion.p>
      </div>
    </section>
  );
}
