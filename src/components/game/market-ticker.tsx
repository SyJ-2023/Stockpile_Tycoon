"use client";

import { MOCK_NEWS } from '@/lib/game-data';
import { TrendingUp, TrendingDown, Zap } from 'lucide-react';

export default function MarketTicker() {
  const getIcon = (effect: string) => {
    switch (effect) {
      case 'Bull Market':
        return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'Crash':
        return <TrendingDown className="h-4 w-4 text-red-400" />;
      default:
        return <Zap className="h-4 w-4 text-yellow-400" />;
    }
  };

  const TickerContent = () => (
    <>
      {MOCK_NEWS.map(news => (
        <div key={news.id} className="flex items-center space-x-2 mx-6">
          {getIcon(news.effect)}
          <span className="font-medium text-foreground/80">{news.headline}</span>
        </div>
      ))}
    </>
  );

  return (
    <div className="bg-card py-2 border-b border-border/50 overflow-hidden relative">
      <div className="flex whitespace-nowrap">
        <div className="flex items-center animate-marquee">
            <TickerContent />
        </div>
        <div className="flex items-center animate-marquee" aria-hidden="true">
            <TickerContent />
        </div>
      </div>
    </div>
  );
}
