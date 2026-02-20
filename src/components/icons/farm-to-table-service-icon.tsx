import React from 'react';

export const FarmToTableServiceIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Truck */}
    <rect x="4" y="12" width="10" height="6" fill="#AED581" />
    <rect x="14" y="10" width="4" height="8" fill="#7CB342" />
    <rect x="6" y="18" width="2" height="2" fill="#33691E" />
    <rect x="12" y="18" width="2" height="2" fill="#33691E" />
    {/* Plate */}
    <circle cx="18" cy="7" r="4" fill="white" />
    <circle cx="18" cy="7" r="3" fill="#FFF9C4" />
  </svg>
);
