import React from 'react';

export const P2PLendingIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Person 1 */}
    <rect x="4" y="10" width="4" height="4" fill="#3498db" />
    <rect x="5" y="8" width="2" height="2" fill="#2980b9" />
    {/* Person 2 */}
    <rect x="16" y="10" width="4" height="4" fill="#e74c3c" />
    <rect x="17" y="8" width="2" height="2" fill="#c0392b" />
    {/* Arrows */}
    <path d="M8 12h8" stroke="#2c3e50" strokeWidth="2" />
    <path d="M14 10l2 2-2 2" fill="none" stroke="#2c3e50" strokeWidth="2" />
  </svg>
);
