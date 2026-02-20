import React from 'react';

export const CryptoValidatorIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Cube Chain */}
    <rect x="10" y="10" width="4" height="4" fill="#f1c40f" />
    <rect x="6" y="6" width="4" height="4" fill="#f39c12" />
    <rect x="14" y="6" width="4" height="4" fill="#f39c12" />
    <rect x="6" y="14" width="4" height="4" fill="#f39c12" />
    <rect x="14" y="14" width="4" height="4" fill="#f39c12" />
    {/* Checkmark */}
    <path d="M10 12l-2 2-1-1 3-3 5 5-1 1-4-4z" fill="#27ae60" />
  </svg>
);
