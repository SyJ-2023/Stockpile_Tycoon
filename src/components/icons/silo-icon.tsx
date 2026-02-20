import React from 'react';

export const SiloIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}>
    <path d="M12,2C9.2,2,7,4.2,7,7v12h10V7C17,4.2,14.8,2,12,2z" fill="#C0C0C0" />
    <rect x="7" y="19" width="10" height="3" fill="#A9A9A9" />
    <rect x="5" y="7" width="14" height="2" fill="#808080" />
    <rect x="5" y="10" width="14" height="2" fill="#808080" />
    <rect x="5" y="13" width="14" height="2" fill="#808080" />
    <rect x="5" y="16" width="14" height="2" fill="#808080" />
    <path d="M12,2c-1.7,0-3,1.3-3,3s1.3,3,3,3s3-1.3,3-3S13.7,2,12,2z" fill="#E0E0E0" />
  </svg>
);
