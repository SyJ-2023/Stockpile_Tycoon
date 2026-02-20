import React from 'react';

export const OptionsTraderIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Up Arrow (Call option) */}
    <path d="M12 4l6 6h-4v8h-4v-8H6z" fill="#2ecc71" />
    {/* Down Arrow (Put option) */}
    <path d="M12 20l-6-6h4v-8h4v8h4z" fill="#e74c3c" />
    {/* Separator */}
    <rect x="4" y="11" width="16" height="2" fill="#bdc3c7" />
  </svg>
);
