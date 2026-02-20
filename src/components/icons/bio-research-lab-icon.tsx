import React from 'react';

export const BioResearchLabIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Microscope */}
    <path d="M10 4h4v2h-4z" fill="#BDBDBD" />
    <path d="M11 6h2v6h-2z" fill="#9E9E9E" />
    <path d="M8 12h8v2H8z" fill="#757575" />
    <path d="M9 14h6v2H9z" fill="#BDBDBD" />
    {/* DNA Strand */}
    <path d="M18 6h2v10h-2V6zm-2 1h-2v2h2V7zm-2 2h2v2h-2V9zm-2 2h-2v2h2v-2zm-2 2h2v2h-2v-2z" fill="#42A5F5" />
  </svg>
);
