import { motion } from 'framer-motion';
import { useState } from 'react';

export default function PremiumImage({ src, alt, ...props }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      className="overflow-hidden w-full h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: isLoaded ? 1 : 0 }}
      transition={{ duration: 0.6 }}
    >
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className="w-full h-full object-cover will-change-transform"
        {...props}
      />
    </motion.div>
  );
}
