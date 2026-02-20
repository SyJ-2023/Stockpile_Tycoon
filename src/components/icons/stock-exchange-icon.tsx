import React from 'react';

export const StockExchangeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="black"
    strokeWidth="0.5"
    shapeRendering="crispEdges"
    {...props}
  >
    <path d="M4 10v7h3v-7H4zM10 10v7h3v-7h-3zM2 22h19v-3H2v3zM16 10v7h3v-7h-3zM11.5 1L2 6v2h19V6l-9.5-5z" />
    <path fill="none" d="M0 0h24v24H0z" />
    {/* Pixelation effect */}
    <rect x="2" y="19" width="19" height="3" />
    <rect x="4" y="8" width="15" height="2" />
    <rect x="3" y="6" width="17" height="2" />
    <rect x="11" y="2" width="1" height="4" />
    <rect x="5" y="10" width="2" height="7" />
    <rect x="11" y="10" width="2" height="7" />
    <rect x="17" y="10" width="2" height="7" />
  </svg>
);
