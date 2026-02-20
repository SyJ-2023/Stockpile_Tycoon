import React from 'react';

export const ClinicIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M4 21 L4 9 L12 3 L20 9 L20 21 L4 21 Z" fill="#F0F8FF" />
    <path d="M5 20 L5 10 L12 5 L19 10 L19 20 L5 20 Z" fill="#E6E6FA" />

    {/* Door */}
    <rect x="11" y="16" width="2" height="4" fill="#A0522D" />

    {/* Windows */}
    <rect x="7" y="11" width="2" height="2" fill="#87CEEB" />
    <rect x="15" y="11" width="2" height="2" fill="#87CEEB" />
    <rect x="7" y="15" width="2" height="2" fill="#87CEEB" />
    <rect x="15" y="15" width="2" height="2" fill="#87CEEB" />

    {/* Red Cross */}
    <rect x="11" y="7" width="2" height="6" fill="#DC143C" />
    <rect x="9" y="9" width="6" height="2" fill="#DC143C" />
  </svg>
);
