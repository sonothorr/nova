import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const Hero: React.FC = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-white">
      {/* Abstract Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-gradient-to-b from-gray-100 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-gradient-to-t from-gray-100 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        
        {/* Mobile Logo Positioned Above Title */}
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:hidden mb-6"
        >
             <span className="font-display font-bold text-3xl tracking-tighter text-nova-black">
                NOVA<span className="text-nova-blue">.</span>
             </span>
        </motion.div>

        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: false, amount: 0.3 }} 
           transition={{ staggerChildren: 0.1 }}
        >
            <motion.h1 
                variants={textVariants}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-semibold text-[17vw] md:text-[13vw] leading-[0.8] tracking-tighter text-nova-black select-none"
            >
                DIGITAL
            </motion.h1>
            
            <motion.div variants={textVariants} transition={{ duration: 1 }} className="flex flex-col md:flex-row items-center justify-center gap-0 md:gap-8 my-1 md:my-0">
                <span className="font-display font-medium text-4xl md:text-6xl text-neutral-400 italic tracking-tight mb-2 md:mb-0">sem</span>
                <h1 className="font-display font-semibold text-[17vw] md:text-[13vw] leading-[0.8] tracking-tighter text-nova-black select-none">
                    DRAMA
                </h1>
            </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mt-8 md:mt-12 text-lg md:text-xl text-neutral-600 max-w-lg leading-relaxed font-medium"
        >
          Seu negócio precisa vender, não de explicações complicadas. 
          Nós resolvemos o digital enquanto você cuida do lucro.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 md:mt-12"
        >
          <Button href="#contato" variant="primary">
            Vamos Conversar
          </Button>
        </motion.div>
      </div>

      {/* Bottom Ticker */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden py-4 border-t border-gray-100 bg-white/50 backdrop-blur-sm">
        <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap flex gap-16"
        >
            {[...Array(10)].map((_, i) => (
                <span key={i} className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                    Design • Estratégia • Performance • Branding •
                </span>
            ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;