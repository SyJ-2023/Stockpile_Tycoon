import React from 'react';

export const FarmerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}>
    <path d="M12 2L2 22h20L12 2z" fill="#D2691E" />
    <path d="M5 20l7-10 7 10H5z" fill="#8B4513" />
    <rect x="10" y="18" width="4" height="4" fill="#F0E68C" />
    <rect x="9" y="14" width="6" height="4" fill="#6B8E23" />
    <rect x="4" y="20" width="16" height="2" fill="#228B22" />
    <rect x="11" y="8" width="2" height="6" fill="#8B4513" />
    <rect x="8" y="12" width="8" height="2" fill="#CD853F" />
  </svg>
);
