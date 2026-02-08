'use client';

import { useState } from 'react';

export default function OutlineBtn({ children, light = false }) {
  const [hovered, setHovered] = useState(false);

  const baseClasses = "inline-flex items-center gap-2.5 px-[38px] py-4 border-[1.5px] uppercase text-[13px] font-normal tracking-cta font-serif cursor-pointer outline-none transition-all duration-300";
  
  const lightClasses = hovered 
    ? "border-white bg-white text-olive" 
    : "border-white bg-transparent text-white";
    
  const darkClasses = hovered 
    ? "border-dark bg-dark text-white" 
    : "border-dark bg-transparent text-dark";

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`${baseClasses} ${light ? lightClasses : darkClasses}`}
    >
      {children}
      <span className="text-base tracking-normal">→</span>
    </button>
  );
}
