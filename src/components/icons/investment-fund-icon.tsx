import React from 'react';

export const InvestmentFundIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-2 .89-2 2v11c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zM10 4h4v2h-4V4zm10 15H4V8h16v11z" />
    <path fill="none" d="M0 0h24v24H0z" />
    {/* Pixelation effect */}
    <rect x="8" y="2" width="8" height="2" />
    <rect x="8" y="4" width="2" height="2" />
    <rect x="14" y="4" width="2" height="2" />
    <rect x="2" y="8" width="20" height="2" />
    <rect x="2" y="10" width="2" height="10" />
    <rect x="20" y="10" width="2" height="10" />
    <rect x="2" y="20" width="20" height="2" />
  </svg>
);
