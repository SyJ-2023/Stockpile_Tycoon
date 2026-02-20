import React from 'react';

export const YieldFarmIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Field */}
    <rect x="4" y="16" width="16" height="4" fill="#27ae60" />
    <rect x="4" y="14" width="16" height="2" fill="#2ecc71" />
    {/* Sprout 1 (Coin) */}
    <rect x="7" y="10" width="2" height="4" fill="#f39c12" />
    <rect x="6" y="8" width="4" height="2" fill="#f1c40f" />
    {/* Sprout 2 (Coin) */}
    <rect x="15" y="10" width="2" height="4" fill="#f39c12" />
    <rect x="14" y="8" width="4" height="2" fill="#f1c40f" />
  </svg>
);
