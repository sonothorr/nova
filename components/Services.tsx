import React from 'react';
import { SERVICES } from '../constants';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const blurVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
  };

  return (
    <section id="servicos" className="py-16 md:py-24 bg-white relative overflow-hidden">
      
      {/* Decorative Rotating Element - Top Right */}
      <motion.div 
        className="absolute top-10 right-[-100px] md:right-10 w-[300px] h-[300px] pointer-events-none opacity-[0.03] text-nova-black z-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
            <path d="M100 0 L112 88 L200 100 L112 112 L100 200 L88 112 L0 100 L88 88 Z" fill="currentColor" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-10 md:mb-20 grid md:grid-cols-2 gap-8 md:gap-12">
          <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: false, amount: 0.3 }}
             variants={blurVariants}
             transition={{ duration: 0.8 }}
             className="relative"
          >
            {/* Small decorative accent */}
            <motion.div 
                className="absolute -left-6 top-2 w-1 h-12 bg-nova-blue/20"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
            />

            <span className="text-nova-blue font-bold tracking-widest uppercase text-xs mb-4 block">
                O que entregamos
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tighter text-nova-black mb-4 md:mb-6 leading-tight">
                Soluções Digitais <br/>
                <span className="text-neutral-400">Integradas.</span>
            </h2>
            <div className="h-[2px] w-16 md:w-24 bg-nova-black mt-4 md:mt-6" />
          </motion.div>

          <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: false, amount: 0.3 }}
             variants={blurVariants}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="space-y-4 md:space-y-6 text-neutral-600 leading-relaxed"
          >
             <p className="font-medium text-nova-black text-lg">
                Excelência técnica encontra estratégia de negócios.
             </p>
             <p className="text-sm md:text-base">
                Não entregamos apenas serviços isolados. Oferecemos um ecossistema completo para quem busca liderança no digital.
             </p>
          </motion.div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          
          {/* Main Large Block */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={blurVariants}
            transition={{ duration: 0.8 }}
            className="md:col-span-2 bg-nova-black text-white rounded-3xl p-8 md:p-14 flex flex-col justify-between min-h-[350px] md:min-h-[400px] group relative overflow-hidden"
          >
            {/* Internal decorative orbit */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-nova-blue/20 rounded-full blur-[80px] group-hover:bg-nova-blue/30 transition-colors duration-500" />
            <motion.div 
                className="absolute -bottom-20 -right-20 w-64 h-64 border border-white/5 rounded-full"
                animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 8, repeat: Infinity }}
            />
            
            <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 md:mb-8 text-white">
                    {SERVICES[0].icon}
                </div>
                <h3 className="text-2xl md:text-5xl font-display font-medium mb-4 md:mb-6">
                    {SERVICES[0].title}
                </h3>
                <p className="text-neutral-400 text-base md:text-xl max-w-lg leading-relaxed">
                    {SERVICES[0].description}
                </p>
            </div>
            
          </motion.div>

          {/* Vertical Stack for other services */}
          <div className="flex flex-col gap-4 md:gap-6">
             {SERVICES.slice(1).map((service, index) => (
                <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    variants={blurVariants}
                    transition={{ duration: 0.8, delay: 0.2 + (index * 0.1) }}
                    className="bg-gray-50 rounded-3xl p-8 flex-1 flex flex-col justify-center hover:bg-gray-100 transition-colors duration-300 border border-transparent hover:border-gray-200 relative overflow-hidden group"
                >
                    {/* Hover effect geometry */}
                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <ArrowRight className="w-5 h-5 text-nova-black -rotate-45" />
                    </div>

                    <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center mb-4 text-nova-black relative z-10">
                        {service.icon}
                    </div>
                    <h3 className="text-xl md:text-2xl font-display font-semibold mb-3 relative z-10">
                        {service.title}
                    </h3>
                    <p className="text-neutral-500 text-sm leading-relaxed relative z-10">
                        {service.description}
                    </p>
                </motion.div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;