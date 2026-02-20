import React from 'react';

export const LiquidityPoolIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Pool */}
    <path d="M4 8h16v10H4z" fill="#3498db" />
    <path d="M6 10h12v6H6z" fill="#5dade2" />
    {/* Coins */}
    <rect x="8" y="12" width="2" height="2" fill="#f1c40f" />
    <rect x="14" y="12" width="2" height="2" fill="#bdc3c7" />
  </svg>
);
