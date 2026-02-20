import React from 'react';

export const OrchardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Tree 1 */}
    <rect x="6" y="14" width="2" height="6" fill="#8D6E63" />
    <path d="M4 10h8v4H4z" fill="#81C784" />
    <rect x="5" y="11" width="2" height="2" fill="#EF5350" />
    {/* Tree 2 */}
    <rect x="16" y="14" width="2" height="6" fill="#8D6E63" />
    <path d="M14 10h8v4h-8z" fill="#AED581" />
    <rect x="17" y="11" width="2" height="2" fill="#FFC107" />
  </svg>
);
