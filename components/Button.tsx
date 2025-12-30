import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  className?: string;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  href
}) => {
  const baseStyles = "relative overflow-hidden inline-flex items-center justify-center px-8 py-4 text-sm font-semibold transition-all duration-300 rounded-full tracking-wide uppercase group border";
  
  const variants = {
    primary: "border-transparent bg-nova-black text-white hover:text-nova-black",
    secondary: "border-transparent bg-gray-100 text-nova-black hover:text-white",
    outline: "bg-transparent text-nova-black border-neutral-200 hover:border-nova-black hover:text-white"
  };

  const fillColors = {
    primary: "bg-white",
    secondary: "bg-nova-black",
    outline: "bg-nova-black"
  };

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
          {children}
          {variant === 'primary' && (
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          )}
      </span>
      <div 
        className={`absolute inset-0 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] ${fillColors[variant]}`} 
      />
    </>
  );

  const Component = motion.button;
  const props = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: "spring", stiffness: 400, damping: 17 },
    className: `${baseStyles} ${variants[variant]} ${className}`,
    onClick: onClick
  };

  if (href) {
      return (
          <motion.a href={href} {...props} as="a">
              {content}
          </motion.a>
      )
  }

  return (
    <Component {...props}>
      {content}
    </Component>
  );
};

export default Button;