import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export const ThinkinITLogo: React.FC<LogoProps> = ({ 
  className = '', 
  size = 'lg',
}) => {
  const sizeMap = {
    sm: { height: 'h-10 sm:h-12' },
    md: { height: 'h-12 sm:h-14' },
    lg: { height: 'h-14 sm:h-16 lg:h-18' },
    xl: { height: 'h-18 sm:h-22 lg:h-26' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center group cursor-pointer ${className}`}>
      <div className="relative flex items-center">
        {/* Subtle cyan/purple glow accent behind enlarged logo */}
        <div className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-brand-primary via-brand-cyan to-brand-accent opacity-25 blur-xl group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"></div>
        
        {/*
          ThinkinIT Authentic Logo Asset:
          - High resolution transparent PNG
          - Authentic brand colors (Cyber Purple + Electric Yellow + White lines)
          - Enlarged and ultra-crisp
        */}
        <img
          src="/logo-dark.png"
          alt="ThinkinIT Technologies - Innovate, Integrate, Elevate"
          className={`relative z-10 ${currentSize.height} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-[0_2px_12px_rgba(109,93,246,0.35)]`}
        />
      </div>
    </div>
  );
};

