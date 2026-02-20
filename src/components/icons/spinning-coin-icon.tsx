"use client";
import React from 'react';
import { cn } from '@/lib/utils';

type Props = {
  size?: number;
  className?: string;
  speed?: number; // Animation duration in seconds
};

export function SpinningCoinIcon({ size = 80, className, speed = 1 }: Props) {
  return (
    <div
      className={cn("coin-sprite-wrapper", className)}
      style={{
        width: size,
        height: size,
        ['--animation-speed' as any]: `${speed}s`,
      }}
    >
      <div className="coin-sprite" />
    </div>
  );
}
