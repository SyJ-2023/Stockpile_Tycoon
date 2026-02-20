
"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useLanguage } from '@/contexts/language-context';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Play, Save } from 'lucide-react';
import { useState, useEffect } from 'react';
import SettingsDialog from './settings-dialog';
import { SpinningCoinIcon } from '../icons/spinning-coin-icon';

interface MainMenuProps {
  onStartNewGame: () => void;
  onLoadGame: () => void;
}

const BackgroundSymbols = () => {
    const [symbols, setSymbols] = useState<JSX.Element[]>([]);
  
    useEffect(() => {
      const generateSymbols = () => {
        return Array.from({ length: 20 }).map((_, i) => {
          const char = ['$', '▲', '▼'][i % 3];
          const size = Math.random() * 24 + 12;
          const duration = Math.random() * 20 + 20;
          const delay = Math.random() * -40;
          return (
            <motion.span
              key={i}
              className="absolute text-primary/10 font-mono"
              style={{
                fontSize: `${size}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${duration}s ease-in-out ${delay}s infinite alternate`,
              }}
            >
              {char}
            </motion.span>
          );
        });
      };
  
      setSymbols(generateSymbols());
    }, []);
  
    return <div className="absolute inset-0 overflow-hidden z-0">{symbols}</div>;
};

export default function MainMenu({ onStartNewGame, onLoadGame }: MainMenuProps) {
  const { t } = useLanguage();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <>
      <div className="relative flex items-center justify-center min-h-screen bg-background p-4 overflow-hidden">
        <BackgroundSymbols />
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10"
        >
          <Card className="w-full max-w-md shadow-2xl shadow-primary/20 border-primary/20 bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center p-8">
              <motion.div 
                className="mx-auto mb-4"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <SpinningCoinIcon size={128} />
              </motion.div>
              <h1 className="text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary via-orange-400 to-red-500 font-headline tracking-tighter drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)] animate-background-pan bg-[length:200%_auto]">
                {t('gameTitle')}
              </h1>
              <p className="text-muted-foreground mt-2 font-medium">{t('gameSubtitle')}</p>
            </CardHeader>
            <CardContent className="p-8 pt-0 flex flex-col gap-4">
              <Button 
                onClick={onStartNewGame} 
                className="w-full h-14 text-xl font-bold"
                size="lg"
              >
                <Play className="mr-2 h-5 w-5" />
                {t('startGame')}
              </Button>
              <Button 
                onClick={onLoadGame} 
                variant="secondary"
              >
                <Save className="mr-2 h-4 w-4" />
                {t('loadGame')}
              </Button>
              <Button 
                variant="outline"
                onClick={() => setIsSettingsOpen(true)}
              >
                <SettingsIcon className="mr-2 h-4 w-4" />
                {t('settings')}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      <SettingsDialog isOpen={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </>
  );
}
