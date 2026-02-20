import React from 'react';

export const DroneDeliveryFleetIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Drone Body */}
    <rect x="9" y="10" width="6" height="4" fill="#90A4AE" />
    {/* Propellers */}
    <rect x="7" y="9" width="2" height="1" fill="#CFD8DC" />
    <rect x="15" y="9" width="2" height="1" fill="#CFD8DC" />
    <rect x="7" y="14" width="2" height="1" fill="#CFD8DC" />
    <rect x="15" y="14" width="2" height="1" fill="#CFD8DC" />
    {/* Package */}
    <rect x="10" y="15" width="4" height="3" fill="#FFC107" />
  </svg>
);
