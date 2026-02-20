import React from 'react';

export const CorporateOfficeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    <path fill="none" d="M0 0h24v24H0z" />
    {/* Pixelation effect */}
    <rect x="10" y="18" width="4" height="2" />
    <rect x="15" y="12" width="5" height="2" />
    <rect x="4" y="12" width="5" height="2" />
    <rect x="4" y="14" width="2" height="6" />
    <rect x="18" y="14" width="2" height="6" />
    <rect x="10" y="8" width="4" height="4" />
    <rect x="7" y="10" width="10" height="2" />
    <rect x="11" y="4" width="2" height="4" />
    <rect x="9" y="6" width="6" height="2" />
  </svg>
);
