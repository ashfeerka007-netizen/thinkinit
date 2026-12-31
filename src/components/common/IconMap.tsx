import React from 'react';
import {
  Dumbbell,
  Shirt,
  Scissors,
  LayoutGrid,
  Building2,
  Globe,
  Calculator,
  Layers,
  Truck,
  Code2,
  ArrowRight,
} from 'lucide-react';

interface IconMapProps {
  name: string;
  className?: string;
}

export const IconMap: React.FC<IconMapProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'Dumbbell':
      return <Dumbbell className={className} aria-hidden="true" />;
    case 'Shirt':
      return <Shirt className={className} aria-hidden="true" />;
    case 'Scissors':
      return <Scissors className={className} aria-hidden="true" />;
    case 'LayoutGrid':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'Calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'Truck':
      return <Truck className={className} aria-hidden="true" />;
    case 'Code2':
      return <Code2 className={className} aria-hidden="true" />;
    default:
      return <ArrowRight className={className} aria-hidden="true" />;
  }
};
