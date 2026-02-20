import React from 'react';

export const InvestmentBankIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Building with columns */}
    <rect x="4" y="8" width="16" height="12" fill="#bdc3c7" />
    <path d="M4 6h16l-8-4z" fill="#95a5a6" />
    <rect x="6" y="8" width="2" height="10" fill="#ecf0f1" />
    <rect x="11" y="8" width="2" height="10" fill="#ecf0f1" />
    <rect x="16" y="8" width="2" height="10" fill="#ecf0f1" />
  </svg>
);
