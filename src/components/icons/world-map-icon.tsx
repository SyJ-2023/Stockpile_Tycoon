import React from 'react';

export const WorldMapIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 36"
    shapeRendering="crispEdges"
    {...props}
  >
    <path fill="currentColor" d="M0 0h64v36H0z" fillOpacity="0" />
    {/* N America */}
    <path fill="currentColor" d="M10 11h1v1h-1z M11 10h2v1h-2z M13 9h1v1h-1z M14 8h1v1h-1z M9 12h3v1h-3z M8 13h5v1h-5z M8 14h5v1h-5z M9 15h4v1h-4z M10 16h3v1h-3z M11 17h3v1h-3z" />
    {/* S America */}
    <path fill="currentColor" d="M14 19h1v1h-1z M13 20h3v1h-3z M13 21h4v1h-4z M14 22h3v1h-3z M15 23h2v1h-2z M15 24h2v1h-2z M16 25h1v1h-1z" />
    {/* Europe */}
    <path fill="currentColor" d="M25 11h1v1h-1z M26 10h1v1h-1z M23 12h5v1h-5z M24 13h4v1h-4z M25 14h3v1h-3z" />
    {/* Africa */}
    <path fill="currentColor"d="M23 17h1v1h-1z M22 18h3v1h-3z M21 19h5v1h-5z M21 20h6v1h-6z M22 21h5v1h-5z M23 22h3v1h-3z M24 23h2v1h-2z" />
    {/* Asia */}
    <path fill="currentColor" d="M28 9h5v1h-5z M28 10h8v1h-8z M27 11h10v1h-10z M29 12h10v1h-10z M30 13h8v1h-8z M31 14h6v1h-6z M32 15h4v1h-4z M38 16h8v1h-8z M39 17h7v1h-7z M40 18h5v1h-5z M45 19h2v1h-2z" />
    {/* Australia */}
    <path fill="currentColor" d="M44 25h1v1h-1z M42 26h5v1h-5z M43 27h4v1h-4z M44 28h2v1h-2z" />
  </svg>
);
