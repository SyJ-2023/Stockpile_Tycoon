import React from 'react';

export const TractorIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Body */}
    <rect x="6" y="10" width="10" height="6" fill="#EF5350" />
    {/* Cabin */}
    <rect x="10" y="6" width="6" height="4" fill="#B71C1C" />
    {/* Big Wheel */}
    <rect x="4" y="14" width="6" height="6" fill="#424242" />
    <rect x="5" y="15" width="4" height="4" fill="#616161" />
    {/* Small Wheel */}
    <rect x="14" y="14" width="4" height="4" fill="#424242" />
    <rect x="15" y="15" width="2" height="2" fill="#616161" />
  </svg>
);
