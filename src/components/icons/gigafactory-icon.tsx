import React from 'react';

export const GigafactoryIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Main building structure */}
    <path d="M2 22V8l10-6 10 6v14H2zm2-2h16V9.4l-8-4.8-8 4.8V20z" fill="#757575" />
    <rect x="4" y="20" width="16" height="2" fill="#616161" />

    {/* Smokestacks */}
    <rect x="15" y="4" width="2" height="6" fill="#9E9E9E" />
    <rect x="18" y="6" width="2" height="4" fill="#9E9E9E" />
    <rect x="16" y="5" width="1" height="1" fill="#BDBDBD" />
    <rect x="19" y="7" width="1" height="1" fill="#BDBDBD" />
    
    {/* Assembly line / windows */}
    <rect x="6" y="12" width="12" height="2" fill="#424242" />
    <rect x="6" y="15" width="12" height="2" fill="#424242" />
    
    {/* Pixelation effect */}
    <rect x="5" y="11" width="1" height="1" fill="white" />
    <rect x="8" y="11" width="1" height="1" fill="white" />
    <rect x="11" y="11" width="1" height="1" fill="white" />
    <rect x="14" y="11" width="1" height="1" fill="white" />
    <rect x="17" y="11" width="1" height="1" fill="white" />
  </svg>
);
