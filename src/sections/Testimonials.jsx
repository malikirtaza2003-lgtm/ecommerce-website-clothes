import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const TestimonialCard = ({ quote, author, role, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end center']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 0.3], [-50, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className="bg-zinc-900/50 border border-zinc-800 p-8 rounded"
    >
      <p className="text-zinc-400 mb-6 italic leading-relaxed">{quote}</p>
      <div>
        <p className="text-zinc-50 font-light">{author}</p>
        <p className="text-xs text-zinc-600">{role}</p>
      </div>
    </motion.div>
  );
};

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Fashion Circle pieces have become staples in my wardrobe. The quality and timeless design are unmatched.",
      author: "Alexandra M.",
      role: "Fashion Editor"
    },
    {
      quote: "The attention to detail is exceptional. Every piece feels luxurious and purposeful.",
      author: "James L.",
      role: "Creative Director"
    },
    {
      quote: "I appreciate the sustainability and ethical practices. Luxury with a conscience.",
      author: "Sofia T.",
      role: "Brand Strategist"
    }
  ];

  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-light text-zinc-50 mb-4">Loved by Discerning Customers</h2>
          <p className="text-zinc-400">Real perspectives on luxury, style, and quality</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard
              key={idx}
              {...testimonial}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
