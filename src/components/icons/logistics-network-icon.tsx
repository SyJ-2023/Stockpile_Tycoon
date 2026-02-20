import React from 'react';

export const LogisticsNetworkIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Globe */}
    <circle cx="12" cy="12" r="10" fill="none" stroke="#B0BEC5" strokeWidth="2" />
    {/* Nodes */}
    <rect x="11" y="4" width="2" height="2" fill="#FF7043" />
    <rect x="5" y="10" width="2" height="2" fill="#66BB6A" />
    <rect x="18" y="14" width="2" height="2" fill="#26C6DA" />
    {/* Paths */}
    <path d="M12 6v6l-5-2 M12 12l7 2" fill="none" stroke="#78909C" strokeWidth="1" />
  </svg>
);
