import React from 'react';

export const SmartHomeHubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* House shape */}
    <path d="M12 3L2 12h3v8h14v-8h3L12 3zm-2 15v-4h4v4H10z" fill="#FFA726" />
    {/* Wifi signal */}
    <path d="M12 11c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="white" />
  </svg>
);
