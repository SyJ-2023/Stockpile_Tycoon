import React from 'react';

export const RicePaddyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Water */}
    <rect x="2" y="14" width="20" height="8" fill="#81D4FA" />
    {/* Rice plants */}
    <path d="M6 12h2v4H6zm4-2h2v6h-2zm4 2h2v4h-2z" fill="#AED581" />
  </svg>
);
