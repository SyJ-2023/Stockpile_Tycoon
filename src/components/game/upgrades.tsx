
"use client";

import { SECTORS, getAssetDetails } from '@/lib/game-data';
import { useGame } from '@/contexts/game-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { AssetDef, Sector } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Progress } from '../ui/progress';

export default function Upgrades() {
  const { unlockedSectors, money, buyAsset, sectorLevels, sectorExperience, getXPForNextLevel, getAssetCost } = useGame();
  const { t } = useLanguage();

  const formatNumber = (num: number) => {
    if (num < 1e3) return num.toFixed(2);
    if (num < 1e6) return (num / 1e3).toFixed(2) + 'K';
    if (num < 1e9) return (num / 1e6).toFixed(2) + 'M';
    if (num < 1e12) return (num / 1e9).toFixed(2) + 'B';
    if (num < 1e15) return (num / 1e12).toFixed(2) + 'T';
    return num.toExponential(2);
  };
  
  const AssetCard = ({ def }: { def: AssetDef }) => {
    const details = getAssetDetails(def.baseName, 1);
    const Icon = details?.icon;
    const typeText = def.type === 'Click' ? t('assetTypeClick') : def.type === 'Idle' ? t('assetTypeIdle') : t('assetTypeHybrid');
    const finalCost = getAssetCost(def);
    
    if (!Icon) return null;

    return (
      <Card key={def.baseName} className="overflow-hidden">
        <CardHeader className="p-4 flex flex-row items-start gap-4 space-y-0">
           <div className="p-3 rounded-md bg-muted">
             <Icon className="w-6 h-6 text-primary"/>
           </div>
           <div className="grid gap-1">
             <CardTitle>{t(`assets.${def.baseName}.baseName`)}</CardTitle>
             <CardDescription>
               {typeText}
             </CardDescription>
           </div>
        </CardHeader>
        <CardContent className="p-4 pt-0">
            <div className="text-sm text-muted-foreground">
                {t('assetStartsAs', {
                    name: t(`assets.${def.baseName}.levels.1`),
                    bonus: details?.dpc_bonus > 0 ? `+${details.dpc_bonus} DPC` : `+${details.dps_bonus} DPS`
                })}
            </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
            <Button 
                className="w-full" 
                onClick={() => buyAsset(def)}
                disabled={money < finalCost}
            >
                {t('buyFor')} ${formatNumber(finalCost)}
            </Button>
        </CardFooter>
      </Card>
    );
  };

  const LockedAssetCard = ({ def }: { def: AssetDef }) => {
    return (
      <Card key={def.baseName} className="overflow-hidden bg-muted/30 border-dashed">
          <CardHeader className="p-4 flex flex-row items-center gap-4 space-y-0 text-muted-foreground">
             <div className="p-3 rounded-md bg-muted/50">
               <Lock className="w-6 h-6"/>
             </div>
             <div className="grid gap-1">
               <CardTitle className="text-base">{t(`assets.${def.baseName}.baseName`)}</CardTitle>
               <CardDescription>
                 {t('unlockAtSectorLevel', { level: def.unlockSectorLevel ?? 0})}
               </CardDescription>
             </div>
          </CardHeader>
      </Card>
    );
  }

  const SectorAccordion = ({ sector }: { sector: Sector }) => {
    const Icon = sector.icon;
    const currentLevel = sectorLevels[sector.name] || 1;
    const currentXP = sectorExperience[sector.name] || 0;
    const xpForNext = getXPForNextLevel(currentLevel);
    const xpProgress = (currentXP / xpForNext) * 100;

    const availableAssets = sector.assets.filter(def => (def.unlockSectorLevel ?? 0) <= currentLevel);
    const lockedAssets = sector.assets.filter(def => (def.unlockSectorLevel ?? 0) > currentLevel);

    return (
        <Accordion type="single" collapsible defaultValue={`sector-${sector.name}`}>
            <AccordionItem value={`sector-${sector.name}`}>
                <AccordionTrigger>
                    <div className="flex items-center gap-4 text-lg font-bold font-headline">
                        <Icon className="w-6 h-6 text-primary" />
                        {t(`sectors.${sector.name}.name`)}
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="mb-4 px-1">
                      <div className="flex justify-between items-center text-xs text-muted-foreground mb-1">
                        <span>{t('sectorLevel', { level: currentLevel })}</span>
                        <span>{Math.floor(currentXP)} / {xpForNext} XP</span>
                      </div>
                      <Progress value={xpProgress} className="h-2" />
                    </div>
                    <div className="space-y-4 pt-4">
                        {availableAssets.map(def => <AssetCard key={def.baseName} def={def} />)}
                        {lockedAssets.map(def => <LockedAssetCard key={def.baseName} def={def} />)}
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-center font-headline">{t('assetMarket')}</h3>
      {SECTORS.filter(sector => unlockedSectors.includes(sector.name)).map(sector => <SectorAccordion key={sector.name} sector={sector} />)}
    </div>
  );
}
