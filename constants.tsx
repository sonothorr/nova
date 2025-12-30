import React from 'react';
import { NavItem, ServiceItem, ProcessStep, StatItem, PortfolioItem } from './types';
import { Globe, Lightbulb, Rocket, Zap, BarChart3, Layers, Target, ShieldCheck, Cpu, MonitorPlay, MousePointerClick } from 'lucide-react';

export const NAV_LINKS: NavItem[] = [
  { label: 'Sobre', href: '#manifesto' },
  { label: 'O Que Fazemos', href: '#servicos' },
  { label: 'Método', href: '#processo' },
  { label: 'Portfolio', href: '#portfolio' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Sites de Alta Performance',
    description: 'O centro do seu ecossistema. Desenvolvemos plataformas rápidas, seguras e otimizadas para conversão, unindo design premium e tecnologia de ponta para transformar visitantes em clientes.',
    icon: <MonitorPlay className="w-6 h-6" />,
  },
  {
    title: 'Redes Sociais & Branding',
    description: 'Não postamos por postar. Criamos narrativas visuais e estratégicas que constroem autoridade e desejo, posicionando sua marca como líder absoluta do segmento.',
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: 'Tráfego Pago',
    description: 'O combustível do crescimento. Criamos e gerenciamos campanhas de anúncios cirúrgicas (Google & Meta) para atrair o público qualificado com previsibilidade e escala.',
    icon: <Target className="w-6 h-6" />,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Entender',
    description: 'Sem questionários chatos. Uma conversa reta para entender onde está o dinheiro.',
  },
  {
    number: '02',
    title: 'Construir',
    description: 'Nada de templates prontos. Design exclusivo e código limpo em tempo recorde.',
  },
  {
    number: '03',
    title: 'Escalar',
    description: 'Colocamos no ar e ajustamos os parafusos para vender mais todos os dias.',
  },
];

export const STATS: StatItem[] = [
  { value: 'Rápido', label: 'Lançamento em até 30 dias' },
  { value: '3x', label: 'Mais conversão que a média' },
  { value: '100%', label: 'Exclusividade' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: 'Lumina Arch',
    category: 'Imobiliário de Luxo',
    imageUrl: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Apex Capital',
    category: 'Mercado Financeiro',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2400&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Velvet Mode',
    category: 'Moda Internacional',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2400&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Nexus AI',
    category: 'Tecnologia',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2400&auto=format&fit=crop',
  }
];