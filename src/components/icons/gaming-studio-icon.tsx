import React from 'react';

export const GamingStudioIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Game Controller */}
    <path d="M4 9h16v8H4z" fill="#757575" />
    <path d="M6 11h2v2H6z M16 11h2v2h-2z" fill="#F44336" />
    <rect x="9" y="8" width="6" height="2" fill="#424242" />
  </svg>
);
