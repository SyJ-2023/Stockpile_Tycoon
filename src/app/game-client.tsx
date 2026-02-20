"use client";

import { useState, useEffect } from "react";
import { GameProvider, SAVE_KEY } from "@/contexts/game-context";
import GameDashboard from "@/components/game/game-dashboard";
import MainMenu from "@/components/game/main-menu";
import SectorSelection from "@/components/game/sector-selection";
import { Sector } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";

type GameStage = "menu" | "sector_selection" | "playing";

export default function GameClient() {
  const [stage, setStage] = useState<GameStage>("menu");
  const [gameKey, setGameKey] = useState(Date.now()); // Used to force re-mount GameProvider
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleStartNewGame = () => {
    localStorage.removeItem(SAVE_KEY); // Clear any old save
    setGameKey(Date.now()); // Force a new game instance
    setStage("sector_selection");
  };

  const handleBackToMenu = () => setStage("menu");

  const handleLoadGame = () => {
    const savedGame = localStorage.getItem(SAVE_KEY);
    if (savedGame) {
      setGameKey(Date.now()); // Ensure context reloads with saved data
      setStage("playing");
    } else {
      toast({
        title: t('noSaveGameTitle'),
        description: t('noSaveGameDescription'),
      });
    }
  };

  const handleSectorSelected = (sector: Sector) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('initialSector', sector.name);
    }
    setStage("playing");
  }

  const renderStage = () => {
    switch (stage) {
      case "menu":
        return <MainMenu onStartNewGame={handleStartNewGame} onLoadGame={handleLoadGame} />;
      case "sector_selection":
        return <SectorSelection onSectorSelected={handleSectorSelected} onBack={handleBackToMenu} />;
      case "playing":
        return (
          <GameProvider key={gameKey}>
            <GameDashboard onBackToMenu={handleBackToMenu} />
          </GameProvider>
        );
      default:
        return <MainMenu onStartNewGame={handleStartNewGame} onLoadGame={handleLoadGame} />;
    }
  }

  return (
    <div className="min-h-screen">
      {renderStage()}
    </div>
  );
}
