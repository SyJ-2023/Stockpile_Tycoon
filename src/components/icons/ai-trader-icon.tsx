import React from 'react';

export const AITraderIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-4-4 1.41-1.41L10 12.17l5.59-5.59L17 8l-7 7z" />
    <rect x="7" y="10" width="2" height="2" fill="white" />
    <rect x="15" y="10" width="2" height="2" fill="white" />
    <rect x="9" y="14" width="6" height="2" />
    <rect x="5" y="6" width="14" height="2" />
    <rect x="5" y="18" width="14" height="2" />
  </svg>
);
