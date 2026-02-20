import React from 'react';

export const SemiconductorIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Chip base */}
    <rect x="4" y="4" width="16" height="16" rx="1" fill="#212121" />
    
    {/* Central processor */}
    <rect x="8" y="8" width="8" height="8" fill="#0D47A1" />
    <rect x="9" y="9" width="6" height="6" fill="#1976D2" />

    {/* Connections/Pins */}
    <rect x="2" y="7" width="2" height="2" fill="#757575" />
    <rect x="2" y="11" width="2" height="2" fill="#757575" />
    <rect x="2" y="15" width="2" height="2" fill="#757575" />

    <rect x="20" y="7" width="2" height="2" fill="#757575" />
    <rect x="20" y="11" width="2" height="2" fill="#757575" />
    <rect x="20" y="15" width="2" height="2" fill="#757575" />

    <rect x="7" y="2" width="2" height="2" fill="#757575" />
    <rect x="11" y="2" width="2" height="2" fill="#757575" />
    <rect x="15" y="2" width="2" height="2" fill="#757575" />

    <rect x="7" y="20" width="2" height="2" fill="#757575" />
    <rect x="11" y="20" width="2" height="2" fill="#757575" />
    <rect x="15" y="20" width="2" height="2" fill="#757575" />
  </svg>
);
