import React from 'react';
import { PROCESS_STEPS } from '../constants';
import { motion } from 'framer-motion';

const Process: React.FC = () => {
  const blurVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
  };

  return (
    <section id="processo" className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
      
      {/* Schematic Background Element */}
      <div className="absolute left-[-10%] top-[20%] w-[500px] h-[500px] pointer-events-none opacity-[0.04]">
        <motion.div 
            className="absolute inset-0 border border-dashed border-nova-black rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
            className="absolute inset-[15%] border border-nova-black rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-[1px] bg-nova-black" />
            <div className="h-full w-[1px] bg-nova-black absolute" />
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={blurVariants}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-20 relative"
        >
             <span className="text-nova-blue font-bold tracking-widest uppercase text-xs mb-4 block">
                Como funciona
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tighter text-nova-black">
                Simples. Direto. <br className="md:hidden" /> <span className="text-neutral-400">Sem enrolação.</span>
            </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gray-200 z-0" />
            
            {/* Connecting Line (Mobile) - Left aligned vertical line */}
            <div className="md:hidden absolute top-6 bottom-12 left-8 w-[1px] border-l border-dashed border-gray-300 z-0" />

            {PROCESS_STEPS.map((step, index) => (
                <motion.div
                    key={step.number}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    variants={blurVariants}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    className="relative z-10 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 ml-4 md:ml-0 group"
                >
                    {/* Badge positioned slightly outside to cover line on mobile */}
                    <div className="w-12 h-12 bg-nova-black text-white rounded-full flex items-center justify-center font-bold font-display text-lg mb-6 border-4 border-white shadow-lg absolute -left-6 top-6 md:static md:left-auto md:top-auto group-hover:scale-110 transition-transform duration-300">
                        {step.number}
                    </div>
                    
                    <h3 className="text-xl font-bold font-display text-nova-black mb-3 mt-2 md:mt-0">
                        {step.title}
                    </h3>
                    
                    <p className="text-neutral-500 text-sm leading-relaxed">
                        {step.description}
                    </p>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Process;