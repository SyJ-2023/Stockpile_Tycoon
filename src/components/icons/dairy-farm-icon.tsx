import React from 'react';

export const DairyFarmIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Barn */}
    <path d="M4 10h16v10H4z" fill="#D7CCC8" />
    <path d="M2 10l10-6 10 6" fill="#A1887F" />
    <rect x="10" y="14" width="4" height="6" fill="#795548" />
    {/* Milk bottle */}
    <rect x="18" y="16" width="4" height="4" fill="white" />
    <rect x="18" y="14" width="4" height="2" fill="#E0E0E0" />
  </svg>
);
