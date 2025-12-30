import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-white pt-24 pb-12 border-t border-neutral-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-center mb-16 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="font-display text-3xl font-bold tracking-tighter mb-2">NOVA<span className="text-nova-blue">.</span></h2>
            <p className="text-neutral-500 text-sm max-w-xs">
              O novo padrão digital para empresas que buscam o extraordinário.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {NAV_LINKS.map(link => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-neutral-800 hover:text-nova-blue transition-colors font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} NOVA. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-nova-black">Instagram</a>
            <a href="#" className="hover:text-nova-black">WhatsApp</a>
            <a href="#" className="hover:text-nova-black">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;