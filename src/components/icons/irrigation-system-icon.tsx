import React from 'react';

export const IrrigationSystemIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Pipe */}
    <rect x="2" y="10" width="20" height="4" fill="#BDBDBD" />
    {/* Sprinklers */}
    <rect x="5" y="8" width="2" height="2" fill="#9E9E9E" />
    <rect x="11" y="8" width="2" height="2" fill="#9E9E9E" />
    <rect x="17" y="8" width="2" height="2" fill="#9E9E9E" />
    {/* Water droplets */}
    <rect x="5" y="15" width="1" height="2" fill="#4FC3F7" />
    <rect x="7" y="16" width="1" height="2" fill="#4FC3F7" />
    <rect x="11" y="15" width="1" height="2" fill="#4FC3F7" />
    <rect x="13" y="16" width="1" height="2" fill="#4FC3F7" />
    <rect x="17" y="15" width="1" height="2" fill="#4FC3F7" />
    <rect x="19" y="16" width="1" height="2" fill="#4FC3F7" />
  </svg>
);
