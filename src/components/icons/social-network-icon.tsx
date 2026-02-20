import React from 'react';

export const SocialNetworkIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Main node */}
    <rect x="10" y="10" width="4" height="4" rx="1" fill="#4285F4" />

    {/* Connecting lines */}
    <path d="M12 10 V 5" stroke="#4285F4" strokeWidth="1" />
    <path d="M12 14 V 19" stroke="#4285F4" strokeWidth="1" />
    <path d="M10 12 H 5" stroke="#4285F4" strokeWidth="1" />
    <path d="M14 12 H 19" stroke="#4285F4" strokeWidth="1" />
    <path d="M10 10 L 6 6" stroke="#4285F4" strokeWidth="1" />
    <path d="M14 10 L 18 6" stroke="#4285F4" strokeWidth="1" />
    <path d="M10 14 L 6 18" stroke="#4285F4" strokeWidth="1" />
    <path d="M14 14 L 18 18" stroke="#4285F4" strokeWidth="1" />

    {/* Other nodes */}
    <rect x="4" y="4" width="3" height="3" rx="1" fill="#34A853" />
    <rect x="17" y="4" width="3" height="3" rx="1" fill="#FBBC05" />
    <rect x="4" y="17" width="3" height="3" rx="1" fill="#EA4335" />
    <rect x="17" y="17" width="3" height="3" rx="1" fill="#34A853" />
    <rect x="11" y="4" width="2" height="2" rx="1" fill="#FBBC05" />
    <rect x="11" y="18" width="2" height="2" rx="1" fill="#EA4335" />
    <rect x="4" y="11" width="2" height="2" rx="1" fill="#34A853" />
    <rect x="18" y="11" width="2" height="2" rx="1" fill="#4285F4" />
  </svg>
);
