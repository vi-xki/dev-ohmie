import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  color?: string;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-8", iconOnly = false, color = "#ed155d", light = false }) => {
  const textColor = light ? "text-white" : "text-neutral-900";
  
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      {/* Premium Geometric Brandmark */}
      <svg 
        viewBox="0 0 100 100" 
        className="h-full w-auto filter drop-shadow-sm" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
       
        <circle cx="50" cy="50" r="42" stroke={color} strokeWidth="12" strokeLinecap="round" />
        
       
        <path 
          d="M38 40V65M38 52C38 45 44 40 50 40C56 40 62 45 62 52V65" 
          stroke={color} 
          strokeWidth="10" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        
       
        <circle cx="50" cy="18" r="5" fill={color} />
      </svg>
      
      {!iconOnly && (
        <span className={`font-black text-lg md:text-xl tracking-tighter ${textColor} flex items-baseline translate-y-[1px]`}>
          ohmie
          <span style={{ color }}>.</span>
        </span>
      )}
    </div>
  );
};

export default Logo;