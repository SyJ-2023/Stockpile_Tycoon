import React from 'react';

export const CombineHarvesterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Body */}
    <rect x="8" y="8" width="12" height="8" fill="#FFC107" />
    {/* Cabin */}
    <rect x="16" y="4" width="4" height="4" fill="#4FC3F7" />
    {/* Reel/Header */}
    <rect x="2" y="12" width="6" height="4" fill="#795548" />
    {/* Wheels */}
    <rect x="9" y="16" width="4" height="4" fill="#3E2723" />
    <rect x="18" y="16" width="2" height="2" fill="#3E2723" />
  </svg>
);
