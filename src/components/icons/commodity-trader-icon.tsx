import React from 'react';

export const CommodityTraderIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Oil Barrel */}
    <rect x="8" y="6" width="8" height="12" fill="#795548" />
    <rect x="7" y="7" width="10" height="2" fill="#5D4037" />
    <rect x="7" y="15" width="10" height="2" fill="#5D4037" />
    {/* Grain */}
    <path d="M18 10h2v2h-2z M20 12h2v2h-2z M18 14h2v2h-2z" fill="#f1c40f" />
    {/* Metal Ingot */}
    <path d="M4 18h4v2H4z M5 16h2v2H5z" fill="#bdc3c7" />
  </svg>
);
