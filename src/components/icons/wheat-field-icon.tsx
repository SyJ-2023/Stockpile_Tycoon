import React from 'react';

export const WheatFieldIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <rect x="2" y="16" width="20" height="6" fill="#F0E68C" />
    {/* Wheat stalks */}
    <path d="M6 10h1v6H6z M10 8h1v8h-1z M14 10h1v6h-1z M18 12h1v4h-1z" fill="#FFD700" />
  </svg>
);
