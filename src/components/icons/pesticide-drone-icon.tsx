import React from 'react';

export const PesticideDroneIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <rect x="9" y="8" width="6" height="4" fill="#90A4AE" />
    {/* Propellers */}
    <rect x="7" y="7" width="2" height="1" fill="#CFD8DC" />
    <rect x="15" y="7" width="2" height="1" fill="#CFD8DC" />
    <rect x="7" y="12" width="2" height="1" fill="#CFD8DC" />
    <rect x="15" y="12" width="2" height="1" fill="#CFD8DC" />
    {/* Tank */}
    <rect x="10" y="13" width="4" height="3" fill="#81D4FA" />
    {/* Spray */}
    <rect x="11" y="16" width="2" height="2" fill="#B3E5FC" />
  </svg>
);
