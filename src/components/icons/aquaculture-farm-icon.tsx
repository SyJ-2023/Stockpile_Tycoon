import React from 'react';

export const AquacultureFarmIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Water */}
    <rect x="4" y="8" width="16" height="10" fill="#4FC3F7" />
    <rect x="5" y="9" width="14" height="8" fill="#81D4FA" />
    {/* Fish 1 */}
    <path d="M8 12h3v2H8z" fill="#FF7043" />
    {/* Fish 2 */}
    <path d="M14 15h3v2h-3z" fill="#FFA726" />
    {/* Aerator/Pump */}
    <rect x="18" y="6" width="2" height="2" fill="#BDBDBD" />
  </svg>
);
