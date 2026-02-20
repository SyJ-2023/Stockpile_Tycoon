
"use client";

import { useState } from 'react';
import { useGame } from '@/contexts/game-context';
import AssetTile from './asset-tile';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function MergeGrid() {
  const { grid, handleDrop } = useGame();
  const [draggingItem, setDraggingItem] = useState<number | null>(null);
  const [hoveredTile, setHoveredTile] = useState<number | null>(null);

  const onDrop = (targetIndex: number) => {
    if (draggingItem !== null && draggingItem !== targetIndex) {
      handleDrop(draggingItem, targetIndex);
    }
    setHoveredTile(null);
    setDraggingItem(null); // Ensure dragging state is cleared
  };
  
  return (
    <div className="w-full aspect-square max-w-2xl mx-auto bg-background/50 rounded-lg p-2 shadow-inner">
      <div className="grid grid-cols-7 grid-rows-7 gap-1 h-full relative">
        {grid.map((asset, index) => (
          <motion.div
            key={index}
            onDrop={() => onDrop(index)}
            onDragOver={(e) => {
              e.preventDefault();
              setHoveredTile(index);
            }}
            onDragLeave={() => {
              if (hoveredTile === index) {
                setHoveredTile(null);
              }
            }}
            className={cn(
              "w-full h-full rounded-md transition-colors",
              hoveredTile === index && draggingItem !== null ? 'bg-primary/20' : ''
            )}
          >
            <AssetTile
              index={index}
              asset={asset}
              onDrop={onDrop}
              setDraggingItem={setDraggingItem}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
