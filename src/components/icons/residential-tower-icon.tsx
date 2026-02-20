import React from 'react';

export const ResidentialTowerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Main tower */}
    <rect x="7" y="2" width="10" height="19" fill="#C0C0C0" />
    <rect x="8" y="3" width="8" height="17" fill="#DCDCDC" />

    {/* Windows */}
    <rect x="9" y="4" width="2" height="2" fill="#ADD8E6" />
    <rect x="13" y="4" width="2" height="2" fill="#ADD8E6" />

    <rect x="9" y="7" width="2" height="2" fill="#ADD8E6" />
    <rect x="13" y="7" width="2" height="2" fill="#ADD8E6" />

    <rect x="9" y="10" width="2" height="2" fill="#ADD8E6" />
    <rect x="13" y="10" width="2" height="2" fill="#ADD8E6" />

    <rect x="9" y="13" width="2" height="2" fill="#ADD8E6" />
    <rect x="13" y="13" width="2" height="2" fill="#ADD8E6" />
    
    <rect x="9" y="16" width="2" height="2" fill="#ADD8E6" />
    <rect x="13" y="16" width="2" height="2" fill="#ADD8E6" />

    {/* Door */}
    <rect x="10" y="19" width="4" height="2" fill="#A0522D" />

    {/* Spire */}
    <path d="M10 2 L12 0 L14 2 Z" fill="#C0C0C0" />
  </svg>
);
