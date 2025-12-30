import React from 'react';
import { motion } from 'framer-motion';

const Manifesto: React.FC = () => {
  const blurVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
  };

  return (
    <section id="manifesto" className="py-16 md:py-32 bg-white border-y border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={blurVariants}
                transition={{ duration: 1 }}
                className="relative flex flex-col items-center md:items-start text-center md:text-left"
            >
                {/* Large Geometric Structure */}
                <motion.div 
                  className="mb-8 md:mb-12 relative w-48 h-48 md:w-64 md:h-64"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                    {/* Background Aura */}
                    <div className="absolute inset-0 bg-nova-blue/10 blur-[60px] md:blur-[80px] rounded-full scale-150" />

                    {/* Outer Orbit - Slow */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 rounded-full border border-neutral-100"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 bg-neutral-300 rounded-full" />
                    </motion.div>

                    {/* Middle Orbit - Dashed Tech Ring */}
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-8 rounded-full border border-dashed border-neutral-300"
                    />

                    {/* Inner Accent Ring */}
                    <motion.div
                        animate={{ rotate: 180 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-16 rounded-full border-[1px] border-nova-blue/30"
                    >
                         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-3 h-3 bg-nova-blue rounded-full shadow-[0_0_15px_rgba(77,163,255,0.8)]" />
                    </motion.div>

                    {/* Core */}
                    <div className="absolute inset-0 m-auto w-16 h-16 md:w-20 md:h-20 bg-white rounded-full shadow-2xl flex items-center justify-center z-10 border border-neutral-50">
                        <div className="relative w-6 h-6 md:w-8 md:h-8">
                            <div className="absolute inset-0 bg-nova-black rounded-full opacity-10 animate-ping" />
                            <div className="absolute inset-2 bg-nova-black rounded-full" />
                        </div>
                    </div>
                </motion.div>

                <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tighter leading-tight mb-4 md:mb-8 relative z-20">
                    O fim do digital <br/>
                    <span className="text-nova-blue">amador.</span>
                </h2>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={blurVariants}
                transition={{ duration: 1, delay: 0.2 }}
                className="space-y-4 md:space-y-6 text-center md:text-left"
            >
                <p className="text-lg md:text-2xl font-light text-neutral-800 leading-relaxed">
                    "A NOVA nasceu de uma inquietação: o mercado digital tornou-se um mar de ruído, templates genéricos e promessas vazias."
                </p>
                <p className="text-neutral-500 text-sm md:text-base leading-relaxed">
                    Não somos uma agência para todos. Somos parceiros de marcas que entenderam que a mediocridade custa caro. Acreditamos no poder do essencial: design limpo, comunicação direta e tecnologia invisível.
                </p>
                <p className="text-neutral-500 text-sm md:text-base leading-relaxed">
                    Eliminamos o excesso para potencializar o que realmente importa. Por isso, <strong className="text-nova-black font-medium">limitamos rigorosamente nossa carteira de clientes</strong>. Não operamos em escala industrial. Aceitamos poucos parceiros por ciclo para garantir que cada projeto receba nossa obsessão pelos detalhes e entrega absoluta.
                </p>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;