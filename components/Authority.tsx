import React from 'react';
import { STATS } from '../constants';
import { motion } from 'framer-motion';

const Authority: React.FC = () => {
  const headerVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: (index: number) => ({ 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1] 
      }
    }),
    hover: {
      y: -10,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  return (
    <section className="py-16 md:py-24 border-y border-neutral-100 bg-white relative overflow-hidden">
        
      {/* Background Scrolling Ticker */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 -rotate-3 opacity-[0.03] pointer-events-none select-none z-0">
        <motion.div 
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap flex gap-10"
        >
            {[...Array(20)].map((_, i) => (
                <span key={i} className="text-8xl md:text-9xl font-display font-black uppercase text-nova-black">
                    Growth • Scale • ROI •
                </span>
            ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={headerVariants}
              transition={{ duration: 0.8 }}
              className="font-display text-3xl md:text-5xl font-medium tracking-tighter leading-tight mb-4 md:mb-6"
            >
              Resultados falam <br />
              <span className="text-nova-blue">mais alto.</span>
            </motion.h2>
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={headerVariants}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-neutral-500 text-base md:text-lg font-light mb-6 md:mb-8 max-w-md"
            >
              Enquanto o mercado vende "curtidas" e "alcance", nós vendemos crescimento patrimonial e domínio de nicho. Seus números são nossa única métrica de vaidade.
            </motion.p>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={headerVariants}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-2 md:gap-4"
            >
               {['Alta Conversão', 'Design Exclusivo', 'Escala Global'].map((tag) => (
                 <span key={tag} className="px-3 py-2 md:px-4 md:py-2 bg-neutral-50 border border-neutral-200 rounded-full text-[10px] md:text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:bg-nova-black hover:text-white transition-colors duration-300 cursor-default">
                   {tag}
                 </span>
               ))}
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                custom={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: false, amount: 0.2 }}
                variants={cardVariants}
                className="bg-nova-black text-white p-6 md:p-8 rounded-2xl flex flex-col justify-center shadow-xl shadow-neutral-200/50 hover:shadow-2xl hover:shadow-nova-blue/20 transition-shadow duration-300 min-h-[140px] md:min-h-auto relative overflow-hidden group"
              >
                {/* Subtle shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />

                <span className="text-2xl md:text-4xl font-display font-bold text-nova-blue mb-2 relative z-10">
                  {stat.value}
                </span>
                <span className="text-xs md:text-sm text-neutral-400 font-medium uppercase tracking-wide leading-snug relative z-10">
                  {stat.label}
                </span>
              </motion.div>
            ))}
             <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={cardVariants}
                custom={3}
                className="bg-neutral-100 p-6 md:p-8 rounded-2xl flex items-center justify-center border border-dashed border-neutral-300 min-h-[140px] md:min-h-auto"
             >
                <span className="text-neutral-400 font-display font-bold text-lg md:text-xl opacity-50">NOVA©</span>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Authority;