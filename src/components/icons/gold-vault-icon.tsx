import React from 'react';

export const GoldVaultIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Vault Door */}
    <rect x="4" y="4" width="16" height="16" fill="#7f8c8d" />
    <rect x="5" y="5" width="14" height="14" fill="#95a5a6" />
    {/* Lock Mechanism */}
    <circle cx="12" cy="12" r="4" fill="#bdc3c7" />
    <circle cx="12" cy="12" r="2" fill="#7f8c8d" />
    {/* Gold Bars */}
    <rect x="8" y="14" width="8" height="2" fill="#f1c40f" />
    <rect x="9" y="16" width="6" height="2" fill="#f39c12" />
  </svg>
);
