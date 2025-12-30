import React from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Portfolio: React.FC = () => {
  const blurVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
  };

  return (
    <section id="portfolio" className="py-16 md:py-40 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12 md:mb-24">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={blurVariants}
                transition={{ duration: 0.8 }}
            >
                <span className="text-nova-blue font-mono text-xs md:text-sm tracking-widest uppercase mb-4 block">
                    // Projetos Selecionados
                </span>
                <h2 className="font-display text-4xl md:text-6xl font-medium tracking-tighter text-nova-black">
                    Seleção <br/>
                    <span className="text-neutral-300">Privada.</span>
                </h2>
            </motion.div>
        </div>

        {/* 
            Mobile: Flex Column with Sticky Stacking
            Desktop: Grid with 2 columns staggered
        */}
        <div className="flex flex-col md:grid md:grid-cols-2 md:gap-16 pb-12 md:pb-0">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              variants={blurVariants}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`
                group cursor-pointer
                /* Sticky Behavior for Mobile */
                sticky md:static
                top-0
                
                /* Visuals */
                bg-white md:bg-transparent
                rounded-3xl md:rounded-none
                border border-neutral-100 md:border-none
                shadow-2xl md:shadow-none
                
                /* Spacing */
                p-5 md:p-0
                mb-8 md:mb-0
                
                /* Desktop Stagger */
                ${index % 2 !== 0 ? 'md:translate-y-24' : ''}
              `}
              style={{
                // Enhanced stacking logic
                // Base offset (top of viewport) + Increment per card
                // This creates the "Folder Tab" effect where each card sticks slightly lower than the previous
                top: `calc(90px + ${index * 45}px)`, 
                zIndex: index + 1
              }}
            >
              <div className="relative overflow-hidden rounded-2xl md:rounded-none mb-4 md:mb-6 aspect-[4/3] md:aspect-[4/3]">
                {/* Desktop Overlay */}
                <div className="absolute inset-0 bg-nova-black/20 group-hover:bg-transparent transition-colors duration-500 z-10 hidden md:block" />
                
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover rounded-xl md:rounded-none"
                />
              </div>
              
              <div className="flex justify-between items-start border-t border-neutral-100 md:border-neutral-200 pt-4 md:pt-6 group-hover:border-nova-black transition-colors duration-500">
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-medium mb-1 group-hover:text-nova-blue transition-colors duration-300">
                        {item.title}
                    </h3>
                    <p className="text-neutral-500 font-mono text-[10px] md:text-xs uppercase tracking-wider">
                        {item.category}
                    </p>
                  </div>
                  <div className="opacity-100 md:opacity-0 md:group-hover:opacity-100 md:-translate-x-4 md:group-hover:translate-x-0 transition-all duration-500">
                      <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-nova-black" />
                  </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;