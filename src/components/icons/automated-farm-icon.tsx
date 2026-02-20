import React from 'react';

export const AutomatedFarmIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Field */}
    <rect x="2" y="14" width="20" height="8" fill="#8BC34A" />
    {/* Robotic Arm */}
    <path d="M12 4h2v8h-2z" fill="#78909C" />
    <path d="M14 8h6v2h-6z" fill="#B0BEC5" />
    <rect x="20" y="7" width="2" height="4" fill="#546E7A" />
    {/* Drone */}
    <rect x="4" y="6" width="4" height="2" fill="#CFD8DC" />
    <rect x="3" y="7" width="1" height="1" fill="#90A4AE" />
    <rect x="8" y="7" width="1" height="1" fill="#90A4AE" />
  </svg>
);
