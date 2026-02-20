
"use client";

import { Asset, AssetLevel } from '@/lib/types';
import { useLanguage } from '@/contexts/language-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { DollarSign, Clock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';


interface AssetInfoPopoverProps {
  asset: Asset;
  details: AssetLevel & { icon: React.FC<any>, type: string, category: string };
}

export default function AssetInfoPopover({ asset, details }: AssetInfoPopoverProps) {
  const { t } = useLanguage();
  const Icon = details.icon;

  const typeText = details.type === 'Click' ? t('assetTypeClick') : details.type === 'Idle' ? t('assetTypeIdle') : t('assetTypeHybrid');
  const typeColor = details.type === 'Click' ? 'text-blue-400' : details.type === 'Idle' ? 'text-green-400' : 'text-purple-400';
  
  return (
    <div className="space-y-3">
        <div className="flex items-center gap-4">
            <div className="p-3 rounded-md bg-muted border">
                <Icon className="w-8 h-8 text-primary"/>
            </div>
            <div className="grid gap-0.5">
                <h3 className="text-lg font-bold text-foreground">
                    {t(`assets.${asset.baseName}.levels.${asset.level}`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                    {t('levelAbbr')} {asset.level} - <span className={cn('font-semibold', typeColor)}>{typeText}</span>
                </p>
            </div>
        </div>

        <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-foreground">{t('baseStats')}</h4>
            <div className="p-3 rounded-lg bg-muted/50 border space-y-2">
                {details.dpc_bonus > 0 && (
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center gap-1.5"><DollarSign className="w-4 h-4"/>{t('moneyPerClick')}</span>
                        <span className="font-mono font-semibold text-blue-400">+{details.dpc_bonus.toLocaleString()}</span>
                    </div>
                )}
                {details.dps_bonus > 0 && (
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="w-4 h-4"/>{t('moneyPerSecond')}</span>
                        <span className="font-mono font-semibold text-green-400">+{details.dps_bonus.toLocaleString()}</span>
                    </div>
                )}
            </div>
        </div>

        <p className="text-xs text-muted-foreground/80 italic pt-2">
            {t(`assets.${asset.baseName}.description`, { defaultValue: ''}) || t('assetGenericDescription')}
        </p>
    </div>
  );
}
