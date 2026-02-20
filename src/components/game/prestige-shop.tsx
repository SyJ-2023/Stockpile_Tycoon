
"use client";

import { useGame } from '@/contexts/game-context';
import { useLanguage } from '@/contexts/language-context';
import { PRESTIGE_UPGRADES } from '@/lib/game-data';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Star, TrendingUp, Banknote } from 'lucide-react';
import { Badge } from '../ui/badge';

const ICONS: { [key: string]: React.FC<any> } = {
    initialPrestige: Star,
    initialMoney: Banknote,
    globalMultiplier: TrendingUp,
};

export default function PrestigeShop() {
    const { prestigePoints, prestigeUpgrades, buyPrestigeUpgrade } = useGame();
    const { t } = useLanguage();

    const formatNumber = (num: number) => {
        if (num < 1e3) return num.toString();
        if (num < 1e6) return (num / 1e3).toFixed(1) + 'K';
        if (num < 1e9) return (num / 1e6).toFixed(1) + 'M';
        return (num / 1e9).toFixed(1) + 'B';
    }

    return (
        <div className="space-y-4">
            <Card className="text-center">
                <CardHeader>
                    <CardTitle>{t('prestigeShop')}</CardTitle>
                    <div className="flex items-center justify-center gap-2 text-2xl font-bold text-yellow-400">
                        <Star className="h-6 w-6"/>
                        <span>{formatNumber(prestigePoints)}</span>
                    </div>
                </CardHeader>
            </Card>

            {Object.values(PRESTIGE_UPGRADES).map(upgrade => {
                const currentLevel = prestigeUpgrades[upgrade.id] || 0;
                const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
                const Icon = ICONS[upgrade.id];
                const effect = upgrade.effect(currentLevel);
                const nextEffect = upgrade.effect(currentLevel + 1);

                return (
                    <Card key={upgrade.id} className="flex flex-col">
                        <CardHeader>
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg">{t(`prestigeUpgrades.${upgrade.id}.name`)}</CardTitle>
                                    <CardDescription className="text-xs">{t(`prestigeUpgrades.${upgrade.id}.description`)}</CardDescription>
                                </div>
                                <div className="p-2 rounded-md bg-muted">
                                    {Icon && <Icon className="w-5 h-5 text-primary" />}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-3">
                           <div className="flex justify-between items-center text-sm">
                                <span className="font-semibold">{t('level')}:</span>
                                <Badge variant="secondary">{currentLevel}</Badge>
                           </div>
                           <div className="flex justify-between items-center text-sm">
                                <span className="font-semibold">{t('effect')}:</span>
                                <span className="font-mono text-green-400">{upgrade.effectDescription(effect)}</span>
                           </div>
                           <div className="flex justify-between items-center text-sm">
                                <span className="font-semibold text-muted-foreground">Next:</span>
                                <span className="font-mono text-green-400/70">{upgrade.effectDescription(nextEffect)}</span>
                           </div>
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full"
                                onClick={() => buyPrestigeUpgrade(upgrade.id)}
                                disabled={prestigePoints < cost}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <span>{t('cost')}: {formatNumber(cost)}</span>
                                    <Star className="w-4 h-4" />
                                </div>
                            </Button>
                        </CardFooter>
                    </Card>
                );
            })}
        </div>
    );
}

