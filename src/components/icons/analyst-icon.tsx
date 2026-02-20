import React from 'react';

export const AnalystIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    <path fill="none" d="M0 0h24v24H0z" />
    {/* Pixelation effect */}
    <rect x="8" y="4" width="2" height="2" />
    <rect x="14" y="4" width="2" height="2" />
    <rect x="10" y="6" width="4" height="2" />
    <rect x="8" y="8" width="8" height="2" />
    <rect x="8" y="10" width="2" height="2" />
    <rect x="14" y="10" width="2" height="2" />
    <rect x="4" y="18" width="16" height="2" />
    <rect x="6" y="16" width="12" height="2" />
    <rect x="8" y="14" width="8" height="2" />
  </svg>
);
