import React from 'react';
import Button from './Button';
import { motion } from 'framer-motion';

const FinalCTA: React.FC = () => {
  const blurVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
  };

  return (
    <section id="contato" className="py-24 md:py-32 bg-white flex items-center justify-center relative overflow-hidden">
        {/* Background Blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-nova-blue/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
            <motion.h2 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                variants={blurVariants}
                transition={{ duration: 0.8 }}
                className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tighter mb-8 text-nova-black"
            >
                Vamos criar <br />
                <span className="text-nova-blue">algo grande?</span>
            </motion.h2>
            
            <motion.div
                 initial="hidden"
                 whileInView="visible"
                 viewport={{ once: false, amount: 0.5 }}
                 variants={blurVariants}
                 transition={{ duration: 0.8, delay: 0.2 }}
            >
                <Button variant="primary" className="text-base md:text-lg px-8 py-4 md:px-10 md:py-5 w-full md:w-auto">
                    Fale com a NOVA
                </Button>
            </motion.div>
        </div>
    </section>
  );
};

export default FinalCTA;