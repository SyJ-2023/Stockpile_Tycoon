import React from 'react';

export const SmallApartmentIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Building shape */}
    <path d="M6 20 L6 8 L18 8 L18 20 L6 20 Z" fill="#DEB887" />
    <path d="M7 19 L7 9 L17 9 L17 19 L7 19 Z" fill="#F4A460" />

    {/* Roof */}
    <path d="M5 8 L19 8 L12 4 L5 8 Z" fill="#A0522D" />

    {/* Door */}
    <rect x="11" y="16" width="2" height="3" fill="#8B4513" />

    {/* Window */}
    <rect x="8" y="11" width="3" height="3" fill="#ADD8E6" />
    <rect x="13" y="11" width="3" height="3" fill="#ADD8E6" />
  </svg>
);
