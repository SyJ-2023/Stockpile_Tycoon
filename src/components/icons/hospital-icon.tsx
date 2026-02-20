import React from 'react';

export const HospitalIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Main building */}
    <rect x="3" y="7" width="18" height="14" fill="#F5F5F5" />
    <rect x="4" y="8" width="16" height="12" fill="#E8E8E8" />

    {/* Entrance */}
    <rect x="10" y="15" width="4" height="6" fill="#DCDCDC" />

    {/* Windows */}
    <rect x="6" y="10" width="2" height="2" fill="#ADD8E6" />
    <rect x="10" y="10" width="4" height="2" fill="#ADD8E6" />
    <rect x="16" y="10" width="2" height="2" fill="#ADD8E6" />
    <rect x="6" y="14" width="2" height="2" fill="#ADD8E6" />
    <rect x="16" y="14" width="2" height="2" fill="#ADD8E6" />

    {/* Roof/Upper part */}
    <rect x="8" y="4" width="8" height="3" fill="#DCDCDC" />

    {/* Red Cross */}
    <rect x="11" y="5" width="2" height="4" fill="#FF6347" />
    <rect x="10" y="6" width="4" height="2" fill="#FF6347" />
  </svg>
);
