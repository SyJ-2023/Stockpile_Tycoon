import React from 'react';

export const RoboAdvisorIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Robot Head */}
    <rect x="8" y="4" width="8" height="6" fill="#bdc3c7" />
    <rect x="10" y="5" width="4" height="2" fill="#3498db" />
    {/* Chart */}
    <path d="M4 18h16v-2H4v2z" fill="#7f8c8d" />
    <path d="M6 16v-4h2v4H6zm4-6v6h2v-6h-2zm4 2v4h2v-4h-2z" fill="#2ecc71" />
  </svg>
);
