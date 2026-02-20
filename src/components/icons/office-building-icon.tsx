import React from 'react';

export const OfficeBuildingIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Building shape */}
    <path d="M8 21 L8 4 L16 4 L16 21 L8 21 Z" fill="#A9A9A9" />
    <path d="M9 20 L9 5 L15 5 L15 20 L9 20 Z" fill="#D3D3D3" />

    {/* Windows */}
    <rect x="10" y="6" width="1" height="2" fill="#87CEFA" />
    <rect x="13" y="6" width="1" height="2" fill="#87CEFA" />
    <rect x="10" y="9" width="1" height="2" fill="#87CEFA" />
    <rect x="13" y="9" width="1" height="2" fill="#87CEFA" />
    <rect x="10" y="12" width="1" height="2" fill="#87CEFA" />
    <rect x="13" y="12" width="1" height="2" fill="#87CEFA" />
    <rect x="10" y="15" width="1" height="2" fill="#87CEFA" />
    <rect x="13" y="15" width="1" height="2" fill="#87CEFA" />

    {/* Door */}
    <rect x="11" y="18" width="2" height="2" fill="#696969" />

    {/* Antenna */}
    <rect x="11" y="2" width="2" height="2" fill="#A9A9A9" />
    <rect x="12" y="1" width="1" height="1" fill="#A9A9A9" />
  </svg>
);
