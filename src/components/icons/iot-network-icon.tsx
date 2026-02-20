import React from 'react';

export const IoTNetworkIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Wifi Signal */}
    <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C19.73 3.27 4.27 3.27 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0z" fill="#03A9F4" />
    <path d="M5 13l2 2c2.76-2.76 7.24-2.76 10 0l2-2c-3.87-3.87-10.13-3.87-14 0z" fill="#03A9F4" />
  </svg>
);
