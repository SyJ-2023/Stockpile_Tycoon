import React from 'react';

export const LivestockPenIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Fence */}
    <path d="M4 8h16v2H4z M4 14h16v2H4z M6 8v8h2V8H6zm6 0v8h2V8h-2zm6 0v8h2V8h-2z" fill="#A1887F" />
    {/* Cow */}
    <rect x="10" y="10" width="4" height="3" fill="white" />
    <rect x="11" y="11" width="2" height="1" fill="black" />
  </svg>
);
