import React from 'react';

export const IconFinanzas = () => (
  <svg width="65" height="65" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="goldGrad" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#FFE37D" />
        <stop offset="100%" stopColor="#D4A531" />
      </linearGradient>
    </defs>
    <rect x="10" y="20" width="60" height="60" rx="8" fill="#00000033" />
    <rect
      x="8"
      y="10"
      width="60"
      height="60"
      rx="8"
      fill="url(#goldGrad)"
      stroke="#FFF4B0"
      strokeWidth="2"
    />
    <rect x="28" y="25" width="8" height="25" rx="2" fill="#FFFCE3" />
    <rect x="40" y="20" width="8" height="30" rx="2" fill="#FFFCE3" />
    <rect x="52" y="30" width="8" height="20" rx="2" fill="#FFFCE3" />
  </svg>
);

export const IconTecnologia = () => (
  <svg width="65" height="65" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="techGrad" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#6FFFFF" />
        <stop offset="100%" stopColor="#00A6C2" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="22" fill="#00F0FF33" />
    <circle
      cx="35"
      cy="35"
      r="20"
      fill="url(#techGrad)"
      stroke="#CFFFFF"
      strokeWidth="2"
    />
    <rect
      x="28"
      y="28"
      width="14"
      height="14"
      rx="3"
      fill="#002B33"
      stroke="#AAFFFF"
      strokeWidth="1.5"
    />
  </svg>
);

export const IconAgricultura = () => (
  <svg width="65" height="65" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="greenGrad" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#9EFF99" />
        <stop offset="100%" stopColor="#46C14B" />
      </linearGradient>
    </defs>
    <ellipse cx="45" cy="65" rx="25" ry="10" fill="#00000022" />
    <path
      d="M45 50 C40 40, 35 30, 45 20 C55 30, 50 40, 45 50"
      fill="url(#greenGrad)"
      stroke="#D8FFD8"
      strokeWidth="2"
    />
    <rect x="43" y="50" width="4" height="12" fill="#3F7F3A" rx="2" />
  </svg>
);

export const IconCorporativo = () => (
  <svg width="65" height="65" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="silverGrad" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#E5E5E5" />
        <stop offset="100%" stopColor="#AFAFAF" />
      </linearGradient>
    </defs>
    <rect x="15" y="25" width="45" height="50" fill="#00000033" rx="4" />
    <rect x="10" y="15" width="45" height="50" fill="url(#silverGrad)" rx="4" />
    <rect key="1" x="20" y="30" width="10" height="6" rx="2" fill="#FFFFFF" opacity="0.8" />
    <rect key="2" x="20" y="40" width="10" height="6" rx="2" fill="#FFFFFF" opacity="0.8" />
    <rect key="3" x="20" y="50" width="10" height="6" rx="2" fill="#FFFFFF" opacity="0.8" />
  </svg>
);

export const IconInmobiliario = () => (
  <svg width="65" height="65" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="casaGrad" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#FFCE9E" />
        <stop offset="100%" stopColor="#D48A4A" />
      </linearGradient>
    </defs>
    <path d="M20 40 L45 20 L70 40 Z" fill="#B6682A" />
    <rect x="25" y="40" width="40" height="30" fill="url(#casaGrad)" rx="4" />
    <rect x="42" y="50" width="10" height="20" fill="#7A4A28" rx="3" />
  </svg>
);

export const IconSanidad = () => (
  <svg width="65" height="65" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="healthGrad" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#FFAACD" />
        <stop offset="100%" stopColor="#FF5EA8" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="22" fill="#FF8BC633" />
    <path
      d="M40 22 L50 22 L50 32 L60 32 L60 42 L50 42 L50 52 L40 52 L40 42 L30 42 L30 32 L40 32 Z"
      fill="url(#healthGrad)"
      stroke="#FFD7EA"
      strokeWidth="2"
    />
  </svg>
);