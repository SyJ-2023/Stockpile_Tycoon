import React from 'react';

export const ClearingHouseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Gear */}
    <path d="M12 8a4 4 0 00-4 4 4 4 0 004 4 4 4 0 004-4 4 4 0 00-4-4zm-6-2h2v-2h8v2h2v8h-2v2H8v-2H6V6zm2 0V4h8v2h2v8h-2v2H8v-2H6V6h2z" fill="#7f8c8d" />
    {/* Arrows */}
    <path d="M12 2l-4 4h8z M12 22l4-4h-8z" fill="#3498db" />
  </svg>
);
