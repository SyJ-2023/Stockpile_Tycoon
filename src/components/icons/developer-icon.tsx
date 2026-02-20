import React from 'react';

export const DeveloperIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Monitor */}
    <path d="M20 3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 13H4V5h16v11z" />
    {/* Monitor Stand */}
    <rect x="8" y="19" width="8" height="2" />
    {/* Code symbols on screen */}
    <path d="M9.4 11.4l-1.8 1.8 1.8 1.8-1.4 1.4L4.8 13l3.2-3.2z" fill="white" />
    <path d="M14.6 11.4l1.8 1.8-1.8 1.8 1.4 1.4L19.2 13l-3.2-3.2z" fill="white" />
    <rect x="11" y="13" width="2" height="4" transform="rotate(25 12 15)" fill="white" />
  </svg>
);
