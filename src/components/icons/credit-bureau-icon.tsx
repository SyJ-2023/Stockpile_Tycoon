import React from 'react';

export const CreditBureauIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Document */}
    <path d="M6 2h8l6 6v14H6V2zm2 2v4h4V4H8zm0 6v2h8v-2H8zm0 4v2h8v-2H8z" fill="#ecf0f1" />
    {/* Stamp */}
    <rect x="14" y="14" width="6" height="6" fill="#27ae60" />
    <path d="M16 17l-1 1 2 2 4-4-1-1-3 3z" fill="white" />
  </svg>
);
