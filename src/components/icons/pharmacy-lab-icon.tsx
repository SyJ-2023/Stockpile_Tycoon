import React from 'react';

export const PharmacyLabIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Beaker */}
    <path d="M9 20 L9 11 L7 9 L7 5 L17 5 L17 9 L15 11 L15 20 L9 20 Z" fill="#E0FFFF" />
    {/* Liquid in Beaker */}
    <rect x="8" y="15" width="8" height="4" fill="#00CED1" />
    
    {/* Bubbles */}
    <rect x="10" y="16" width="1" height="1" fill="#AFEEEE" />
    <rect x="13" y="17" width="1" height="1" fill="#AFEEEE" />
    <rect x="11" y="18" width="1" height="1" fill="#AFEEEE" />

    {/* Molecule */}
    <rect x="4" y="6" width="2" height="2" fill="#FF4500" />
    <rect x="18" y="6" width="2" height="2" fill="#32CD32" />
    <rect x="4" y="12" width="2" height="2" fill="#4682B4" />
    <path d="M6 7 L12 10 L18 7" fill="none" stroke="#696969" strokeWidth="1" />
    <path d="M6 13 L12 10 L18 13" fill="none" stroke="#696969" strokeWidth="1" />
  </svg>
);
