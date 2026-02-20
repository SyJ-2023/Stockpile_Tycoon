import React from 'react';

export const SaaSIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Browser window */}
    <path d="M4 4h16v14H4z" fill="#4DD0E1" />
    <rect x="4" y="4" width="16" height="3" fill="#00ACC1" />
    {/* Content */}
    <rect x="6" y="9" width="12" height="2" fill="white" />
    <rect x="6" y="12" width="8" height="2" fill="white" />
  </svg>
);
