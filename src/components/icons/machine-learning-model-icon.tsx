import React from 'react';

export const MachineLearningModelIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    {/* Brain/Neural Network */}
    <circle cx="12" cy="6" r="2" fill="#81C784" />
    <circle cx="6" cy="12" r="2" fill="#4FC3F7" />
    <circle cx="18" cy="12" r="2" fill="#4FC3F7" />
    <circle cx="12" cy="18" r="2" fill="#FFB74D" />
    <path d="M12 8v8 M8 12h8" stroke="#E0E0E0" strokeWidth="1" />
    <path d="M7 11l4-4 M17 11l-4-4 M7 13l4 4 M17 13l-4 4" stroke="#E0E0E0" strokeWidth="1" />
  </svg>
);
