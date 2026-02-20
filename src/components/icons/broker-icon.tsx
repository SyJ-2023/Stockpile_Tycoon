import React from 'react';

export const BrokerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Suit */}
    <path d="M8 8h8v10H8z" fill="#2c3e50" />
    {/* Shirt */}
    <path d="M10 8h4v4h-4z" fill="#ecf0f1" />
    {/* Tie */}
    <path d="M11 10h2v5l-1 2-1-2z" fill="#c0392b" />
    {/* Head */}
    <path d="M10 4h4v4h-4z" fill="#f1c40f" />
    {/* Phone */}
    <path d="M17 12h2v4h-2z" fill="#7f8c8d" />
    <path d="M17 11h2v1h-2z" fill="#95a5a6" />
  </svg>
);
