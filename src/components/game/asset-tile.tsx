
"use client";

import { cn } from '@/lib/utils';
import type { Asset } from '@/lib/types';
import { getAssetDetails } from '@/lib/game-data';
import { motion, useDragControls } from 'framer-motion';
import { useLanguage } from '@/contexts/language-context';
import { PointerEvent, useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import AssetInfoPopover from './asset-info-popover';


interface AssetTileProps {
  index: number;
  asset: Asset | null;
  onDrop: (targetIndex: number) => void;
  setDraggingItem: (index: number | null) => void;
}

export default function AssetTile({ asset, index, onDrop, setDraggingItem }: AssetTileProps) {
  const { t } = useLanguage();
  const details = asset ? getAssetDetails(asset.baseName, asset.level) : null;
  const Icon = details?.icon;
  const dragControls = useDragControls();

  const getTierColor = (level: number) => {
    if (level >= 5) return 'bg-primary/30 border-primary text-primary';
    if (level >= 3) return 'bg-accent/30 border-accent text-accent-foreground';
    return 'bg-secondary/30 border-secondary-foreground/50';
  };
  
  const assetAbbreviation = asset && details ? t(`assets.${asset.baseName}.abbreviations.${asset.level}`) : '';

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (asset) {
      // Prevents default browser behavior, like text selection
      e.preventDefault(); 
      setDraggingItem(index);
      dragControls.start(e, { snapToCursor: true });
    }
  };

  const handlePointerUp = () => {
    setDraggingItem(null);
  };
  
  const tileContent = (
      <motion.div
        id={`asset-tile-${index}`}
        drag={!!asset}
        dragControls={dragControls}
        dragListener={false}
        onDragEnd={() => onDrop(index)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        whileDrag={{ scale: 1.2, zIndex: 50, cursor: 'grabbing' }}
        layout
        className={cn(
          'w-full h-full rounded-md border-2 transition-all duration-200 flex flex-col items-center justify-center p-1 text-center shadow-sm relative',
          'border-transparent',
          details ? getTierColor(details.level) : 'bg-muted/10 border-dashed border-border/50',
          asset ? 'cursor-grab' : 'cursor-default'
        )}
      >
        {details && Icon && (
          <>
            <Icon className="w-5 h-5 md:w-6 md:h-6 mb-1 flex-shrink-0" />
            <div className="text-xs font-bold leading-tight text-center">
              <span className="block truncate">{assetAbbreviation}</span>
              <span className="block text-muted-foreground/80 font-mono">{t('levelAbbr')} {details.level}</span>
            </div>
          </>
        )}
      </motion.div>
  );

  if (asset && details) {
    return (
      <Popover>
        <PopoverTrigger asChild>{tileContent}</PopoverTrigger>
        <PopoverContent className="w-64">
          <AssetInfoPopover asset={asset} details={details} />
        </PopoverContent>
      </Popover>
    );
  }

  return tileContent;
}
