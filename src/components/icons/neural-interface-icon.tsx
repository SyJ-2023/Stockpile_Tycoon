import React from 'react';

export const NeuralInterfaceIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Head shape with chip */}
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14h-2v-2h2v2zm4 0h-2v-2h2v2zm-2-4h-2V7h2v5z" fill="#9575CD" />
    <rect x="11" y="4" width="2" height="3" fill="#5E35B1" />
  </svg>
);
