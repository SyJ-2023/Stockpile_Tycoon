import React from 'react';

export const RanchIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <rect x="2" y="18" width="20" height="4" fill="#A1887F" />
    {/* Fence */}
    <path d="M4 14h16v2H4z M6 10v6h2v-6H6zm6 0v6h2v-6h-2z" fill="#D7CCC8" />
    {/* Cow */}
    <rect x="14" y="12" width="4" height="3" fill="white" />
    <rect x="15" y="13" width="2" height="1" fill="black" />
  </svg>
);
