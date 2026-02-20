import React from 'react';

export const HPCIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Cluster of servers */}
    <rect x="4" y="4" width="6" height="6" fill="#3498db" />
    <rect x="14" y="4" width="6" height="6" fill="#3498db" />
    <rect x="4" y="14" width="6" height="6" fill="#3498db" />
    <rect x="14" y="14" width="6" height="6" fill="#3498db" />
    {/* Connections */}
    <path d="M10 7h4v2h-4z M7 10h2v4H7z M15 10h2v4h-2z M10 15h4v2h-4z" fill="#95a5a6" />
  </svg>
);
