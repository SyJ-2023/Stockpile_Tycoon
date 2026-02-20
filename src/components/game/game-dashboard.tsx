"use client";

import GameHeader from './header';
import MarketTicker from './market-ticker';
import MainPanel from './main-panel';
import SidePanel from './side-panel';
import { useLanguage } from '@/contexts/language-context';
import { useGame } from '@/contexts/game-context';
import { Card } from '../ui/card';
import { TrendingDown, TrendingUp, Zap } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SectorMap from './sector-map';
import Image from 'next/image';
import { SectorName } from '@/lib/types';

interface GameDashboardProps {
  onBackToMenu: () => void;
}

const backgroundImages: Record<SectorName, string> = {
  Finance: '/images/backgrounds/finance-bg.png',
  Technology: '', // Add paths for other sectors
  Agriculture: '',
  Corporate: '',
  'Real Estate': '',
  Healthcare: '',
};

export default function GameDashboard({ onBackToMenu }: GameDashboardProps) {
  const { language } = useLanguage();
  const { marketEvent, isSectorMapOpen, initialSector } = useGame();
  const {t} = useLanguage();

  const getEventDetails = (eventName: string) => {
    switch (eventName) {
        case 'Bull Market':
            return { icon: TrendingUp, color: 'text-green-400', titleKey: 'event.bullMarket.title', descriptionKey: 'event.bullMarket.description' };
        case 'Crash':
            return { icon: TrendingDown, color: 'text-red-400', titleKey: 'event.crash.title', descriptionKey: 'event.crash.description' };
        case 'Volatility':
            return { icon: Zap, color: 'text-yellow-400', titleKey: 'event.volatility.title', descriptionKey: 'event.volatility.description' };
        default:
            return { icon: Zap, color: 'text-foreground', titleKey: 'event.default.title', descriptionKey: '' };
    }
  }
  const eventDetails = marketEvent ? getEventDetails(marketEvent.effect) : null;
  const EventIcon = eventDetails?.icon;
  const categoryTranslation = marketEvent ? t(`assetCategory.${marketEvent.targetCategory}`) : '';
  
  const bgImage = backgroundImages[initialSector];

  return (
    <div className="bg-background min-h-screen flex flex-col relative" key={language}>
       {bgImage && (
        <Image
          src={bgImage}
          alt="Sector background"
          fill
          quality={80}
          className="object-cover -z-0 opacity-20 blur-sm"
          priority
        />
      )}
      <GameHeader onBackToMenu={onBackToMenu} />
      <MarketTicker />
      <main className="flex-grow p-4 lg:p-6 relative">
      <AnimatePresence>
        {isSectorMapOpen && <SectorMap key="sector-map" />}
          {marketEvent && eventDetails && EventIcon && (
              <motion.div
                key="market-event"
                initial={{ opacity: 0, y: -50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="absolute top-4 inset-x-4 md:left-1/2 md:-translate-x-1/2 md:w-auto md:max-w-md z-20"
              >
                  <Card className="p-4 bg-card/80 backdrop-blur-sm border-2 border-primary/50 shadow-lg shadow-primary/20">
                      <div className="flex items-center gap-4">
                          <EventIcon className={`w-8 h-8 flex-shrink-0 ${eventDetails.color}`} />
                          <div>
                              <h3 className={`font-bold text-lg ${eventDetails.color}`}>{t(eventDetails.titleKey)}</h3>
                              <p className="text-sm text-muted-foreground">{eventDetails.descriptionKey ? t(eventDetails.descriptionKey, { category: categoryTranslation }) : marketEvent.headline}</p>
                          </div>
                      </div>
                  </Card>
              </motion.div>
          )}
        </AnimatePresence>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full pt-8">
          <div className="lg:col-span-8">
            <MainPanel />
          </div>
          <div className="lg:col-span-4">
            <SidePanel />
          </div>
        </div>
      </main>
    </div>
  );
}
