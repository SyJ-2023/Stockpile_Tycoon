import React from 'react';

export const PaymentGatewayIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Credit Card */}
    <rect x="4" y="8" width="16" height="10" rx="1" fill="#2980b9" />
    <rect x="4" y="12" width="16" height="2" fill="#2c3e50" />
    {/* Arrow */}
    <path d="M12 4l-4 4h3v4h2V8h3z" fill="#2ecc71" />
    {/* Globe */}
    <circle cx="18" cy="6" r="3" fill="#ecf0f1"/>
    <path d="M18 3v6 M15 6h6" stroke="#bdc3c7" strokeWidth="1" />
  </svg>
);
