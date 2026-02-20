import React from 'react';

export const CornIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Leaves */}
    <path d="M12,2 L14,6 L12,5 L10,6 Z" fill="#228B22" />
    <path d="M9,5 L7,9 L9,8 L11,9 Z" fill="#32CD32" />
    <path d="M15,5 L17,9 L15,8 L13,9 Z" fill="#32CD32" />

    {/* Corn cob */}
    <path d="M9,7 C7,11 7,15 9,22 L15,22 C17,15 17,11 15,7 Z" fill="#FFD700" />
    
    {/* Kernels (pixelated look) */}
    <rect x="10" y="8" width="1" height="1" fill="#F0E68C" />
    <rect x="12" y="8" width="1" height="1" fill="#F0E68C" />
    <rect x="11" y="9" width="1" height="1" fill="#F0E68C" />
    <rect x="13" y="9" width="1" height="1" fill="#F0E68C" />
    <rect x="10" y="10" width="1" height="1" fill="#F0E68C" />
    <rect x="12" y="10" width="1" height="1" fill="#F0E68C" />
    <rect x="9" y="11" width="1" height="1" fill="#F0E68C" />
    <rect x="11" y="11" width="1" height="1" fill="#F0E68C" />
    <rect x="13" y="11" width="1" height="1" fill="#F0E68C" />
    <rect x="10" y="12" width="1" height="1" fill="#F0E68C" />
    <rect x="12" y="12" width="1" height="1" fill="#F0E68C" />
    <rect x="11" y="13" width="1" height="1" fill="#F0E68C" />
    <rect x="13" y="13" width="1" height="1" fill="#F0E68C" />
    <rect x="10" y="14" width="1" height="1" fill="#F0E68C" />
    <rect x="12" y="14" width="1" height="1" fill="#F0E68C" />
    <rect x="9" y="15" width="1" height="1" fill="#F0E68C" />
    <rect x="11" y="15" width="1" height="1" fill="#F0E68C" />
    <rect x="13" y="15" width="1" height="1" fill="#F0E68C" />
    <rect x="10" y="16" width="1" height="1" fill="#F0E68C" />
    <rect x="12" y="16" width="1" height="1" fill="#F0E68C" />
    <rect x="11" y="17" width="1" height="1" fill="#F0E68C" />
    <rect x="13" y="17" width="1" height="1" fill="#F0E68C" />
    <rect x="10" y="18" width="1" height="1" fill="#F0E68C" />
    <rect x="12" y="18" width="1" height="1" fill="#F0E68C" />
    <rect x="11" y="19" width="1" height="1" fill="#F0E68C" />
    <rect x="10" y="20" width="1" height="1" fill="#F0E68C" />
    <rect x="12" y="20" width="1" height="1" fill="#F0E68C" />
  </svg>
);
