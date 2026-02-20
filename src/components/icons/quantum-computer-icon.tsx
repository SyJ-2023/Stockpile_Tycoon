import React from 'react';

export const QuantumComputerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Central core */}
    <circle cx="12" cy="12" r="3" fill="#8A2BE2" />
    
    {/* Orbiting electrons/qubits */}
    <circle cx="12" cy="12" r="6" stroke="#483D8B" strokeWidth="1" fill="none" />
    <circle cx="6" cy="12" r="1.5" fill="#00FFFF" />
    <circle cx="18" cy="12" r="1.5" fill="#00FFFF" />
    <circle cx="12" cy="6" r="1.5" fill="#00FFFF" />
    <circle cx="12" cy="18" r="1.5" fill="#00FFFF" />

    {/* Outer orbit */}
    <circle cx="12" cy="12" r="9" stroke="#483D8B" strokeWidth="1" strokeDasharray="2,2" fill="none" />
    <circle cx="4.2" cy="15.8" r="1.5" fill="#7FFFD4" />
    <circle cx="19.8" cy="8.2" r="1.5" fill="#7FFFD4" />
    <circle cx="8.2" cy="4.2" r="1.5" fill="#7FFFD4" />
    <circle cx="15.8" cy="19.8" r="1.5" fill="#7FFFD4" />
    
    {/* Pixelation effect */}
    <rect x="11" y="11" width="2" height="2" fill="#9370DB" />
  </svg>
);
