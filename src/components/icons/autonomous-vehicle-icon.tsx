import React from 'react';

export const AutonomousVehicleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Car body */}
    <path d="M4 14h16v4H4z" fill="#B0BEC5" />
    <path d="M5 12h14v2H5z" fill="#78909C" />
    {/* Wheels */}
    <rect x="6" y="18" width="4" height="2" fill="#37474F" />
    <rect x="14" y="18" width="4" height="2" fill="#37474F" />
    {/* Sensors */}
    <rect x="11" y="10" width="2" height="2" fill="#00BCD4" />
  </svg>
);
