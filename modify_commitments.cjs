const fs = require('fs');

const code = `import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 50, damping: 15 } 
  },
};

export const CommitmentsSection: React.FC = () => {
  return (
    <section className="relative py-24 w-full bg-[#0b0c10] overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-luminosity"
      >
        {/* Placeholder for the user's uploaded video */}
        <source src="/video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60 z-0 pointer-events-none" />

      <div className="relative z-10 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="font-sans-body text-3xl sm:text-4xl font-bold text-white tracking-tight">Three ways, three commitments</h2>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          
          {/* Commitment 1 */}
          <motion.div variants={itemVariants} className="group relative">
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-[2px] w-full bg-red-600 mb-6 origin-left"
            ></motion.div>
            <h3 className="font-sans-body text-xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors">Strengthen</h3>
            <p className="font-sans-body text-sm text-neutral-400 leading-relaxed">
              Anonymous reporting, so anyone anywhere can speak up without risk to themselves.
            </p>
          </motion.div>

          {/* Commitment 2 */}
          <motion.div variants={itemVariants} className="group relative">
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="h-[2px] w-full bg-red-600 mb-6 origin-left"
            ></motion.div>
            <h3 className="font-sans-body text-xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors">Expand</h3>
            <p className="font-sans-body text-sm text-neutral-400 leading-relaxed">
              Our global reach, across the CrimeLens network and with trusted partners.
            </p>
          </motion.div>

          {/* Commitment 3 */}
          <motion.div variants={itemVariants} className="group relative">
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="h-[2px] w-full bg-red-600 mb-6 origin-left"
            ></motion.div>
            <h3 className="font-sans-body text-xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors">Build</h3>
            <p className="font-sans-body text-sm text-neutral-400 leading-relaxed">
              A Global Intelligence Fusion Centre, turning community information into ethical, de-identified, actionable intelligence.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};
`;

fs.writeFileSync('src/components/CommitmentsSection.tsx', code);
