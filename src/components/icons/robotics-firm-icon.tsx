import React from 'react';

export const RoboticsFirmIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Head */}
    <rect x="8" y="4" width="8" height="6" rx="1" fill="#B0BEC5" />
    {/* Eye */}
    <rect x="11" y="6" width="2" height="2" fill="#FF5252" />
    
    {/* Body */}
    <rect x="6" y="11" width="12" height="8" fill="#78909C" />
    <rect x="10" y="12" width="4" height="6" fill="#546E7A" />

    {/* Arms */}
    <rect x="3" y="12" width="2" height="5" fill="#90A4AE" />
    <rect x="19" y="12" width="2" height="5" fill="#90A4AE" />
    
    {/* Legs/Treads */}
    <rect x="7" y="20" width="10" height="2" fill="#455A64" />
    <circle cx="8" cy="21" r="1.5" fill="#37474F" />
    <circle cx="16" cy="21" r="1.5" fill="#37474F" />
  </svg>
);
