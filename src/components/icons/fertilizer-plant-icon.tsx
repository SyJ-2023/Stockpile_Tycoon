import React from 'react';

export const FertilizerPlantIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Factory Building */}
    <path d="M4 20V8l6-4 6 4v12H4z" fill="#BCAAA4" />
    {/* Smokestack */}
    <rect x="14" y="2" width="4" height="10" fill="#8D6E63" />
    {/* Bag of fertilizer */}
    <rect x="6" y="14" width="6" height="6" fill="#FFFFFF" />
    <path d="M7 15h4v1H7z M7 17h4v1H7z" fill="#4CAF50" />
  </svg>
);
