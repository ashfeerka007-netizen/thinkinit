import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const ThinkinITLogo: React.FC<LogoProps> = ({ 
  className = '', 
  size = 'md' 
}) => {
  const sizeMap = {
    sm: { height: 'h-12 sm:h-14' },
    md: { height: 'h-16 sm:h-22' },
    lg: { height: 'h-20 sm:h-28' },
    xl: { height: 'h-24 sm:h-36' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center group cursor-pointer ${className}`}>
      <div className="relative flex items-center">
        {/* Glow accent */}
        <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent opacity-30 blur-xl group-hover:opacity-75 transition duration-500 pointer-events-none"></div>
        
        {/*
          Uploaded Logo Image:
          - Extra-large size for maximum brand prominence
          - mix-blend-mode: screen + invert filter eliminates white box background
            making it blend seamlessly into the dark navy theme
        */}
        <img
          src="/logo.png"
          alt="ThinkinIT Technologies"
          style={{ mixBlendMode: 'screen', filter: 'invert(1) brightness(1.35) contrast(1.15)' }}
          className={`relative z-10 ${currentSize.height} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
        />
      </div>
    </div>
  );
};
