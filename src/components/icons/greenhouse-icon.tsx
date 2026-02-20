import React from 'react';

export const GreenhouseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Frame */}
    <path d="M4 20V10l8-6 8 6v10H4z" fill="none" stroke="#A1887F" strokeWidth="2" />
    {/* Glass Panels */}
    <path d="M4 20V10l8-6 8 6v10H4z" fill="#C8E6C9" fillOpacity="0.7" />
    {/* Plants Inside */}
    <rect x="7" y="16" width="2" height="2" fill="#4CAF50" />
    <rect x="11" y="14" width="2" height="4" fill="#66BB6A" />
    <rect x="15" y="15" width="2" height="3" fill="#4CAF50" />
  </svg>
);
