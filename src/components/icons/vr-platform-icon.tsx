import React from 'react';

export const VRPlatformIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Headset Body */}
    <path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-1 14H4V6h16v12z" fill="#3F51B5" />
    <rect x="5" y="7" width="14" height="10" fill="#283593" />

    {/* Lenses */}
    <rect x="7" y="9" width="4" height="6" fill="#00BCD4" />
    <rect x="13" y="9" width="4" height="6" fill="#00BCD4" />
    <rect x="8" y="10" width="2" height="4" fill="#E0F7FA" />
    <rect x="14" y="10" width="2" height="4" fill="#E0F7FA" />
    
    {/* Strap */}
    <path d="M1 10h2v4H1z" fill="#5C6BC0" />
    <path d="M22 10h1v4h-1z" fill="#5C6BC0" />
  </svg>
);
