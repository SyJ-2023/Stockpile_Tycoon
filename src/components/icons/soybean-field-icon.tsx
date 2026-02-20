import React from 'react';

export const SoybeanFieldIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Field rows */}
    <rect x="2" y="8" width="20" height="2" fill="#C5E1A5" />
    <rect x="2" y="12" width="20" height="2" fill="#AED581" />
    <rect x="2" y="16" width="20" height="2" fill="#9CCC65" />
    {/* Soybeans */}
    <rect x="5" y="9" width="1" height="1" fill="#FFF9C4" />
    <rect x="10" y="13" width="1" height="1" fill="#FFF9C4" />
    <rect x="15" y="17" width="1" height="1" fill="#FFF9C4" />
  </svg>
);
