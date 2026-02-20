"use client";

import { DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useGame } from '@/contexts/game-context';
import MergeGrid from './merge-grid';
import { useLanguage } from '@/contexts/language-context';

export default function MainPanel() {
  const { handleClick } = useGame();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-6 h-full">
      <Card className="flex-shrink-0">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button 
                onClick={handleClick}
                className="w-full md:w-auto h-24 text-2xl rounded-full aspect-square transition-transform duration-100 ease-in-out active:scale-95 shadow-lg shadow-primary/20"
                size="lg"
            >
              <DollarSign className="w-12 h-12" />
            </Button>
            <p className="text-lg text-center font-semibold">{t('clickForCapital')}</p>
          </div>
        </CardContent>
      </Card>
      <Card className="flex-grow">
        <CardContent className="p-4 h-full">
          <MergeGrid />
        </CardContent>
      </Card>
    </div>
  );
}
