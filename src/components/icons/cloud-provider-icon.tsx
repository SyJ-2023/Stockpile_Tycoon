import React from 'react';

export const CloudProviderIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Cloud shape */}
    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" fill="#42A5F5" />
    
    {/* Pixelation effect */}
    <rect x="5" y="10" width="14" height="8" fill="#1E88E5" />
    <rect x="8" y="8" width="8" height="2" fill="#1E88E5" />
    <rect x="10" y="6" width="4" height="2" fill="#1E88E5" />

    {/* Data blocks floating up to the cloud */}
    <rect x="8" y="16" width="2" height="2" fill="#90CAF9" />
    <rect x="11" y="17" width="2" height="2" fill="#90CAF9" />
    <rect x="14" y="16" width="2" height="2" fill="#90CAF9" />
  </svg>
);
