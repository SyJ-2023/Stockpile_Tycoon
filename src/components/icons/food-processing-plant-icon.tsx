import React from 'react';

export const FoodProcessingPlantIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Building */}
    <rect x="2" y="8" width="20" height="14" fill="#B0BEC5" />
    {/* Conveyor Belt */}
    <rect x="4" y="16" width="16" height="2" fill="#78909C" />
    {/* Food item */}
    <rect x="8" y="14" width="2" height="2" fill="#FFB74D" />
    <rect x="14" y="14" width="2" height="2" fill="#EF5350" />
    {/* Smokestack */}
    <rect x="18" y="4" width="2" height="4" fill="#90A4AE" />
  </svg>
);
