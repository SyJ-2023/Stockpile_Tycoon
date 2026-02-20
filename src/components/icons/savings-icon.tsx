import React from 'react';

export const SavingsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Pig body */}
    <path d="M5 10h14v8H5z" fill="#f4acb7" />
    {/* Head */}
    <path d="M19 8h2v6h-2z" fill="#f4acb7" />
    {/* Snout */}
    <rect x="21" y="10" width="2" height="2" fill="#e85d75" />
    {/* Legs */}
    <rect x="7" y="18" width="2" height="2" fill="#e85d75" />
    <rect x="15" y="18" width="2" height="2" fill="#e85d75" />
    {/* Ear */}
    <path d="M18 7h2v1h-2z" fill="#e85d75" />
    {/* Coin Slot */}
    <rect x="10" y="7" width="4" height="2" fill="#2c3e50" />
  </svg>
);
