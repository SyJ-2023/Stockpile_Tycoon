
"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useGame } from "@/contexts/game-context";
import { useLanguage } from "@/contexts/language-context";
import { Progress } from "../ui/progress";
import { Star, TrendingUp, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Blessing } from "@/lib/types";

interface PrestigeDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    activeBlessing: Blessing | null;
}

export default function PrestigeDialog({ isOpen, onOpenChange, activeBlessing }: PrestigeDialogProps) {
  const { money, prestigeCost, calculatePrestigePointsToGain, prestigeReset, prestigePoints } = useGame();
  const { t } = useLanguage();

  const canPrestige = money >= prestigeCost;
  const pointsToGain = calculatePrestigePointsToGain(money);
  const prestigeProgress = Math.min((money / prestigeCost) * 100, 100);

  const currentBonus = (prestigePoints * 10).toFixed(0);
  const newTotalPoints = prestigePoints + pointsToGain;
  const newBonus = (newTotalPoints * 10).toFixed(0);


  const formatNumber = (num: number) => {
    if (num < 1e3) return num.toFixed(2);
    if (num < 1e6) return (num / 1e3).toFixed(2) + 'K';
    if (num < 1e9) return (num / 1e6).toFixed(2) + 'M';
    if (num < 1e12) return (num / 1e9).toFixed(2) + 'B';
    return (num / 1e12).toFixed(2) + 'T';
  };

  const handlePrestige = () => {
    prestigeReset(activeBlessing ?? undefined);
    onOpenChange(false);
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('ipoTitle')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('prestigeTooltip')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        
        <div className="space-y-4 my-4">
            {activeBlessing && (
              <Card className="border-primary/50 bg-primary/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg text-primary">
                    <Sparkles className="h-5 w-5" />
                    {t('ipoBlessing')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  <h4 className="font-semibold">{activeBlessing.title}</h4>
                  <p className="text-xs text-muted-foreground">{activeBlessing.description}</p>
                </CardContent>
              </Card>
            )}

            <div className="space-y-2">
                <Progress value={prestigeProgress} className="h-2" />
                <div className="text-xs flex justify-between font-mono">
                    <span>${formatNumber(money)}</span>
                    <span>${formatNumber(prestigeCost)}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                <div className="bg-muted/50 p-3 rounded-md border">
                    <p className="text-sm text-muted-foreground">{t('prestigePointsOnReset')}</p>
                    <p className="text-2xl font-bold text-yellow-400 flex items-center justify-center gap-1.5">
                        <Star className="h-5 w-5"/>
                        {pointsToGain}
                    </p>
                </div>
                <div className="bg-muted/50 p-3 rounded-md border">
                    <p className="text-sm text-muted-foreground">{t('estimatedTotalBonus')}</p>
                    <p className="text-2xl font-bold text-green-400 flex items-center justify-center gap-1.5">
                        <TrendingUp className="h-5 w-5"/>
                        +{newBonus}%
                    </p>
                </div>
            </div>

            <div className="text-center text-xs text-muted-foreground">
                {t('currentBonus')}: +{currentBonus}%
            </div>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
          <AlertDialogAction onClick={handlePrestige} disabled={!canPrestige}>
            {t('confirmPrestige')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
