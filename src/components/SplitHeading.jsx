import React from 'react';
import { motion } from 'framer-motion';

export default function SplitHeading({
  as = 'h2',
  children,
  className = '',
  delay = 0,
}) {
  const Tag = as;

  return (
    <Tag className={className}>
      <motion.span
        className="block"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{
          duration: 0.6,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </Tag>
  );
}
