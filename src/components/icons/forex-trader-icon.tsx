import React from 'react';

export const ForexTraderIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Dollar */}
    <path d="M10 4v2h2v12h2V6h2V4h-6zm-4 8v2h2v4h2v-4h2v-2H6z" fill="#27ae60" />
    {/* Euro */}
    <path d="M18 12v-2h-4v10h4v-2h-2v-2h2v-2h-2v-2h2z" fill="#2980b9" />
    {/* Arrows */}
    <path d="M2 8h4l-2-4z" fill="#e67e22"/>
    <path d="M22 16h-4l2 4z" fill="#e67e22"/>
  </svg>
);
