import React from 'react';

export const DataCenterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    <path d="M4 2h16c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2zm0 14h16c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2zm0-7h16c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2z" />
    {/* Pixelation effect */}
    <rect x="4" y="4" width="16" height="4" />
    <rect x="4" y="11" width="16" height="4" />
    <rect x="4" y="18" width="16" height="4" />
    <rect x="6" y="5" width="2" height="2" fill="white" />
    <rect x="6" y="12" width="2" height="2" fill="white" />
    <rect x="6" y="19" width="2" height="2" fill="white" />
  </svg>
);
