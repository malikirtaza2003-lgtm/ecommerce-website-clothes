import { motion } from 'framer-motion';

export default function About() {
  const values = [
    {
      title: 'Quality',
      description: 'We source premium materials and employ master craftspeople to create pieces of lasting value'
    },
    {
      title: 'Sustainability',
      description: 'Ethical production, responsible sourcing, and minimal waste are core to our operations'
    },
    {
      title: 'Simplicity',
      description: 'We believe luxury is in refinement, not excess. Clean lines and timeless design'
    },
    {
      title: 'Authenticity',
      description: 'Every piece tells a story of passion, dedication, and unwavering commitment to excellence'
    }
  ];

  return (
    <div className="bg-zinc-950 min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-light text-zinc-50 mb-8">
            Fashion Circle
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            A luxury fashion brand dedicated to creating timeless pieces that elevate the everyday.
          </p>
        </motion.div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light text-zinc-50 mb-8">Our Story</h2>
            <div className="space-y-6 text-zinc-400">
              <p>
                Fashion Circle was born from a simple belief: that true luxury lies in simplicity, quality, 
                and timeless design. Founded in 2020, we set out to create a brand that transcends seasonal 
                trends and delivers lasting value.
              </p>
              <p>
                Every collection is a celebration of craft, attention to detail, and our unwavering 
                commitment to excellence. We work exclusively with premium suppliers and partner with 
                master craftspeople who share our vision.
              </p>
              <p>
                Today, Fashion Circle represents more than a clothing brand. It's a movement toward 
                conscious consumption, elevated aesthetics, and pieces that will be treasured for years to come.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative h-[500px] overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1547467003-eedbc08af371?w=600&h=800&fit=crop"
              alt="Fashion Circle Brand"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-light text-zinc-50 mb-16">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl text-zinc-50 font-light mb-3">{value.title}</h3>
                <p className="text-zinc-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
