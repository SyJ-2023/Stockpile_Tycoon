
"use client";

import { useGame } from '@/contexts/game-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DollarSign, MousePointerClick, Clock, Star, Zap, Globe, Rocket, Building, LogOut } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { Progress } from '../ui/progress';
import { useState, useEffect } from 'react';
import PrestigeDialog from './prestige-dialog';
import { SpinningCoinIcon } from '../icons/spinning-coin-icon';
import { Blessing, BlessingType } from '@/lib/types';
import { SECTORS } from '@/lib/game-data';

export default function GameHeader({ onBackToMenu }: GameHeaderProps) {
  const { money, dpc, dps, prestigePoints, toggleSectorMap } = useGame();
  const { t } = useLanguage();
  const [isPrestigeDialogOpen, setIsPrestigeDialogOpen] = useState(false);
  const [activeBlessing, setActiveBlessing] = useState<Blessing | null>(null);

  useEffect(() => {
    if (isPrestigeDialogOpen) {
      // Determine if a blessing should appear
      const blessingRoll = Math.random();
      let selectedBlessing: Blessing | null = null;
      
      const extraSectorChance = 0.30;
      const permanentAssetChance = 0.15;
      
      if (blessingRoll < permanentAssetChance) { // 15% for permanent asset
          selectedBlessing = {
              type: 'permanentAsset',
              title: t('ipoBlessingPermanentAssetTitle'),
              description: t('ipoBlessingPermanentAssetDescription'),
              apply: (initialState) => {
                  if (Math.random() < 0.3) { // 30% chance to actually get it
                      const newGrid = [...initialState.grid];
                      const permanentAsset = { id: 'perm_asset_0', baseName: 'InvestmentFund', level: 2 };
                      newGrid[0] = permanentAsset;
                      return { ...initialState, grid: newGrid };
                  }
                  return initialState;
              }
          };
      } else if (blessingRoll < permanentAssetChance + extraSectorChance) { // 30% for extra sector
          selectedBlessing = {
              type: 'extraSector',
              title: t('ipoBlessingExtraSectorTitle'),
              description: t('ipoBlessingExtraSectorDescription'),
              apply: (initialState) => {
                  if (Math.random() < 0.2) { // 20% chance to actually get it
                      const availableSectors = SECTORS.map(s => s.name).filter(s => s !== initialState.initialSector);
                      const randomSector = availableSectors[Math.floor(Math.random() * availableSectors.length)];
                      if (randomSector && !initialState.unlockedSectors.includes(randomSector)) {
                          return { ...initialState, unlockedSectors: [...initialState.unlockedSectors, randomSector] };
                      }
                  }
                  return initialState;
              }
          };
      }
      setActiveBlessing(selectedBlessing);
    }
  }, [isPrestigeDialogOpen, t]);


  const formatNumber = (num: number) => {
    if (num < 1e3) return num.toFixed(2);
    if (num < 1e6) return (num / 1e3).toFixed(2) + 'K';
    if (num < 1e9) return (num / 1e6).toFixed(2) + 'M';
    if (num < 1e12) return (num / 1e9).toFixed(2) + 'B';
    return (num / 1e12).toFixed(2) + 'T';
  };

  return (
    <>
      <header className="p-4 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl lg:text-3xl font-bold text-primary font-headline">
            {t('gameTitle')}
          </h1>
          <div className="flex-grow flex items-center justify-center gap-4 lg:gap-6 flex-wrap">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 font-mono text-lg p-2 rounded-md bg-muted/50">
                    <SpinningCoinIcon size={24} />
                    <span className="font-semibold">{formatNumber(money)}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{t('totalMoney')}</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 font-mono text-sm p-2 rounded-md">
                    <MousePointerClick className="h-4 w-4 text-accent" />
                    <span>{formatNumber(dpc)}/{t('perClick')}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{t('moneyPerClick')}</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 font-mono text-sm p-2 rounded-md">
                    <Clock className="h-4 w-4 text-accent" />
                    <span>{formatNumber(dps)}/{t('perSecond')}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{t('moneyPerSecond')}</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 font-mono text-sm p-2 rounded-md">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <span className="font-semibold">{prestigePoints}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{t('prestigePoints', { bonus: (10 * prestigePoints).toFixed(0) })}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="flex items-center gap-2">
              <TooltipProvider>
                  <Tooltip>
                      <TooltipTrigger asChild>
                          <Button variant="outline" size="icon" onClick={toggleSectorMap}>
                              <Globe className="h-5 w-5" />
                          </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                          <p>{t('worldMapTooltip')}</p>
                      </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                      <TooltipTrigger asChild>
                          <Button variant="outline" size="icon" onClick={() => setIsPrestigeDialogOpen(true)}>
                              <Rocket className="h-5 w-5" />
                          </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                          <p>{t('ipoTitle')}</p>
                      </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                      <TooltipTrigger asChild>
                           <Button variant="destructive" size="icon" onClick={onBackToMenu}>
                              <LogOut className="h-5 w-5" />
                          </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                          <p>{t('exitToMenu')}</p>
                      </TooltipContent>
                  </Tooltip>
              </TooltipProvider>
          </div>
        </div>
      </header>
      <PrestigeDialog 
        isOpen={isPrestigeDialogOpen} 
        onOpenChange={setIsPrestigeDialogOpen} 
        activeBlessing={activeBlessing} 
      />
    </>
  );
}
