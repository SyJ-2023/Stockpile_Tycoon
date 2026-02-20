import React from 'react';

export const ATMIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Machine body */}
    <rect x="4" y="4" width="16" height="18" fill="#7f8c8d" />
    {/* Screen */}
    <rect x="6" y="6" width="12" height="6" fill="#3498db" />
    {/* Keypad */}
    <rect x="6" y="14" width="6" height="6" fill="#95a5a6" />
    {/* Card slot */}
    <rect x="14" y="14" width="4" height="1" fill="#2c3e50" />
    {/* Cash slot */}
    <rect x="14" y="17" width="4" height="2" fill="#2c3e50" />
  </svg>
);
