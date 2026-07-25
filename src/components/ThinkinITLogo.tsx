import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const ThinkinITLogo: React.FC<LogoProps> = ({ 
  className = '', 
  iconOnly = false,
  size = 'md' 
}) => {
  const sizeMap = {
    sm: { icon: 28, text: 'text-lg', badge: 'px-1.5 py-0.5 text-[10px]' },
    md: { icon: 36, text: 'text-xl', badge: 'px-2 py-0.5 text-xs' },
    lg: { icon: 44, text: 'text-2xl', badge: 'px-2.5 py-1 text-xs' },
    xl: { icon: 56, text: 'text-3xl', badge: 'px-3 py-1 text-sm' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-3 group cursor-pointer ${className}`}>
      {/* Emblem */}
      <div className="relative flex items-center justify-center">
        {/* Glow backdrop */}
        <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent opacity-60 blur-md group-hover:opacity-100 transition duration-500"></div>
        
        <svg 
          width={currentSize.icon} 
          height={currentSize.icon} 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 transition-transform duration-300 group-hover:scale-105"
        >
          <rect width="100" height="100" rx="24" fill="#0B1020" />
          <rect x="2" y="2" width="96" height="96" rx="22" stroke="url(#logo_border_grad)" strokeWidth="3" />
          
          {/* ThinkinIT Emblem Nodes & Path */}
          <path 
            d="M26 28H74C76.7614 28 79 30.2386 79 33V41C79 43.7614 76.7614 46 74 46H56V72C56 74.7614 53.7614 77 51 77H44C41.2386 77 39 74.7614 39 72V46H26C23.2386 46 21 43.7614 21 41V33C21 30.2386 23.2386 28 26 28Z" 
            fill="url(#logo_main_grad)" 
          />
          
          {/* Tech Nodes */}
          <circle cx="50" cy="37" r="4.5" fill="#00C896" className="animate-pulse" />
          <circle cx="66" cy="37" r="3.5" fill="#FFD84D" />
          <circle cx="34" cy="37" r="3.5" fill="#FFFFFF" />
          <circle cx="47.5" cy="62" r="3" fill="#00C896" />

          {/* Neural link lines */}
          <line x1="34" y1="37" x2="50" y2="37" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.6" />
          <line x1="50" y1="37" x2="66" y2="37" stroke="#00C896" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.8" />
          <line x1="47.5" y1="37" x2="47.5" y2="62" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.5" />

          <defs>
            <linearGradient id="logo_border_grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6D5DF6" />
              <stop offset="0.5" stopColor="#2C3EFD" />
              <stop offset="1" stopColor="#00C896" />
            </linearGradient>
            <linearGradient id="logo_main_grad" x1="21" y1="28" x2="79" y2="77" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6D5DF6" />
              <stop offset="1" stopColor="#2C3EFD" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`font-heading font-extrabold tracking-tight text-white ${currentSize.text}`}>
              Thinkin<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-[#A5B4FC] to-brand-accent">IT</span>
            </span>
            <span className={`rounded-full font-semibold bg-brand-primary/20 text-brand-primary border border-brand-primary/30 ${currentSize.badge}`}>
              TECH
            </span>
          </div>
          <span className="text-[10px] tracking-widest text-slate-400 font-medium uppercase -mt-1 group-hover:text-brand-accent transition-colors">
            Technologies
          </span>
        </div>
      )}
    </div>
  );
};
