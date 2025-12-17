import React from 'react'
import { motion } from 'framer-motion'


const ScrollExample = () => {
  return (
    <div className="h-[200vh] p-10">
        <motion.h1
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mt-40"
      >
        I appear on scroll
      </motion.h1>

    </div>
  )
}

export default ScrollExample