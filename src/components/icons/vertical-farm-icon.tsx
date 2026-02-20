import React from 'react';

export const VerticalFarmIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Building */}
    <rect x="8" y="2" width="8" height="20" fill="#E0E0E0" />
    {/* Trays */}
    <rect x="10" y="6" width="4" height="2" fill="#A5D6A7" />
    <rect x="10" y="10" width="4" height="2" fill="#A5D6A7" />
    <rect x="10" y="14" width="4" height="2" fill="#A5D6A7" />
    <rect x="10" y="18" width="4" height="2" fill="#A5D6A7" />
    {/* UV Lights */}
    <rect x="9" y="5" width="6" height="1" fill="#CE93D8" />
    <rect x="9" y="9" width="6" height="1" fill="#CE93D8" />
    <rect x="9" y="13" width="6" height="1" fill="#CE93D8" />
    <rect x="9" y="17" width="6" height="1" fill="#CE93D8" />
  </svg>
);
