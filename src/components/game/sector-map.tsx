"use client";

import { useGame } from '@/contexts/game-context';
import { useLanguage } from '@/contexts/language-context';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { X, Lock } from 'lucide-react';
import { SECTORS } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { Sector } from '@/lib/types';
import { useState } from 'react';
import { WorldMapIcon } from '../icons/world-map-icon';


const sectorPositions: { [key in Sector['name']]: { top: string; left: string } } = {
    Finance: { top: '35%', left: '25%' },       // N. America East
    Technology: { top: '38%', left: '15%' },    // N. America West
    Agriculture: { top: '65%', left: '30%' },   // S. America
    Corporate: { top: '40%', left: '55%' },      // Europe
    'Real Estate': { top: '45%', left: '80%' },   // Asia
    Healthcare: { top: '75%', left: '70%' },    // Australia
};

const SectorNode = ({ 
    sector, 
    isUnlocked, 
    onUnlock, 
    unlockCost,
    money,
}: { 
    sector: Sector, 
    isUnlocked: boolean, 
    onUnlock: (sector: Sector) => void, 
    unlockCost: number,
    money: number,
}) => {
    const { t } = useLanguage();
    const Icon = sector.icon;
    const [isHovered, setIsHovered] = useState(false);

    const formatNumber = (num: number) => {
        if (num < 1e6) return num.toLocaleString('en-US', { maximumFractionDigits: 0 });
        if (num < 1e9) return (num / 1e6).toFixed(2) + 'M';
        if (num < 1e12) return (num / 1e9).toFixed(2) + 'B';
        return (num / 1e12).toFixed(2) + 'T';
    };

    const position = sectorPositions[sector.name];

    return (
        <motion.div
            className="absolute"
            style={{ top: position.top, left: position.left, transform: 'translate(-50%, -50%)' }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
        >
            <motion.div
                className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300",
                    isUnlocked ? "bg-primary/50 border-primary cursor-default" : "bg-muted/50 border-border hover:border-primary cursor-pointer"
                )}
                animate={{
                    scale: isUnlocked ? [1, 1.1, 1] : 1,
                    boxShadow: isUnlocked ? `0 0 25px hsl(var(--primary))` : '0 0 0px rgba(0,0,0,0)'
                }}
                transition={{ repeat: isUnlocked ? Infinity : 0, duration: 3, ease: 'easeInOut' }}
                onClick={() => !isUnlocked && onUnlock(sector)}
            >
                <Icon className={cn("w-6 h-6", isUnlocked ? 'text-primary-foreground' : 'text-muted-foreground')} />
            </motion.div>
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 z-10"
                    >
                        <Card className={cn("text-center transition-all duration-300 relative overflow-hidden backdrop-blur-sm bg-card/80 border-primary/30", isUnlocked ? 'border-primary/80' : '')}>
                            <CardHeader className="pb-4">
                                <CardTitle>{t(`sectors.${sector.name}.name`)}</CardTitle>
                                <CardDescription>{t(`sectors.${sector.name}.description`)}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {isUnlocked ? (
                                    <div className="font-bold text-primary">{t('unlocked')}</div>
                                ) : (
                                    <Button onClick={() => onUnlock(sector)} className="w-full" disabled={money < unlockCost}>
                                        <Lock className="mr-2 h-4 w-4" />
                                        {t('unlockFor', { amount: formatNumber(unlockCost) })}
                                    </Button>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};


export default function SectorMap() {
    const { unlockedSectors, toggleSectorMap, unlockSector, getCurrentSectorUnlockCost, money } = useGame();
    const { t } = useLanguage();

    const currentUnlockCost = getCurrentSectorUnlockCost();

    const handleUnlock = (sector: Sector) => {
        if (money >= currentUnlockCost) {
            unlockSector(sector.name);
        }
    };
    
  return (
    <AnimatePresence>
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
            <motion.div
                 initial={{ y: "100vh", opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 exit={{ y: "100vh", opacity: 0 }}
                 transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                 className="bg-background rounded-xl shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col p-6 border overflow-hidden"
            >
                <div className="flex justify-between items-center mb-6 flex-shrink-0">
                    <h2 className="text-3xl font-bold font-headline text-primary">{t('worldMapTitle')}</h2>
                    <Button variant="ghost" size="icon" onClick={toggleSectorMap}>
                        <X className="h-6 w-6" />
                    </Button>
                </div>
                <div className="flex-grow relative bg-background rounded-lg border shadow-inner overflow-hidden">
                    <WorldMapIcon className="absolute inset-0 w-full h-full object-cover text-primary/10" />
                    <div className="relative z-10 w-full h-full">
                        {SECTORS.map(sector => (
                            <SectorNode 
                                key={sector.name}
                                sector={sector}
                                isUnlocked={unlockedSectors.includes(sector.name)}
                                onUnlock={handleUnlock}
                                unlockCost={currentUnlockCost}
                                money={money}
                            />
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    </AnimatePresence>
  )
}
